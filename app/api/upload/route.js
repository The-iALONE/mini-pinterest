import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { s3Client } from '@/app/_lib/arvan';
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { filename, fileType, isAvatar } = body;

    if (!filename || !fileType) {
      return NextResponse.json({ error: "Filename and fileType are required" }, { status: 400 });
    }

    if (!fileType.startsWith('image/')) {
      return NextResponse.json({ error: "Only image files are allowed" }, { status: 400 });
    }

    if(!isAvatar) {
      const uniqueFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}-${filename}`;
      const key = `posts/${session.user.id}/${uniqueFileName}`;
      const command = new PutObjectCommand({
        Bucket: process.env.ARVAN_BUCKET_NAME,
        Key: key,
        ContentType: fileType,
      });

      const signedUrl = await getSignedUrl(s3Client, command, { expiresIn: 60 });

      return NextResponse.json({ signedUrl, key });
    } 
    else
    {
      const uniqueFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}-${filename}`;
      const key = `avatar/${session.user.id}/${uniqueFileName}`;
      const command = new PutObjectCommand({
        Bucket: process.env.ARVAN_BUCKET_NAME,
        Key: key,
        ContentType: fileType,
      });

      const signedUrl = await getSignedUrl(s3Client, command, { expiresIn: 60 });

      return NextResponse.json({ signedUrl, key });
    }
  } catch (error) {
    console.error("Error generating signed URL:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}