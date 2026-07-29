import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { checkUserExists, createUser } from '@/app/_lib/db';

export async function POST(request) {
  try {
    const { username, password, fullName } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password required' }, { status: 400 });
    }
    if (username.length < 3) {
      return NextResponse.json({ error: 'Username must be at least 3 characters' }, { status: 400 });
    }
    if (password.length < 4) {
      return NextResponse.json({ error: 'Password must be at least 4 characters' }, { status: 400 });
    }
    
    const checkUser = await checkUserExists(username);

    if (checkUser) {
      return NextResponse.json({ error: 'Username already exists' }, { status: 409 });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    
    const result = await createUser(username, hashedPassword, fullName);
    
    return NextResponse.json({ 
      success: true, 
      userId: result.recordset[0].id,
      message: 'User registered successfully' 
    }, { status: 201 });
    
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}