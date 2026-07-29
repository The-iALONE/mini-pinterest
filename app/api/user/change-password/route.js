import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';
import { getUserById, updateUserPassword } from '@/app/_lib/db';
import bcrypt from 'bcryptjs';

export async function PUT(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { currentPassword, newPassword } = await request.json();
  if (!currentPassword || !newPassword) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  if (newPassword.length < 4) {
    return NextResponse.json({ error: "Password too short (min 4 chars)" }, { status: 400 });
  }

  const user = await getUserById(session.user.id);
  if (!user || !user.password) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const isValid = await bcrypt.compare(currentPassword, user.password);
  if (!isValid) {
    return NextResponse.json({ error: "Current password is incorrect" }, { status: 401 });
  }

  const hashedPassword = bcrypt.hashSync(newPassword, 10);

  await updateUserPassword(session.user.id, hashedPassword);

  return NextResponse.json({ success: true });
}