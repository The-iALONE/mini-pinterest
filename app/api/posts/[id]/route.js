import { deletePost, isPostByThisUser, updatePost } from "@/app/_lib/db";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function PUT(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const postId = Number(id);
  if (isNaN(postId)) {
    return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
  }

  try {
    const postOwner = await isPostByThisUser(postId);
    if (!postOwner || postOwner.length === 0) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    if (postOwner[0].userId !== session.user.id && session.user.role !== 'admin') {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { caption } = await request.json();

    await updatePost(caption, postId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating post:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(request, {params}) {
  try{
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
      const { id } = await params;
      const postId = Number(id);
    if (isNaN(postId)) {
        return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
    }
    await deletePost(postId);
    return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error deleting post:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}