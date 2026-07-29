'use server';
import bcrypt from 'bcryptjs';
import { checkUserExists, createUser, getUserCredentials } from './db';

export async function validateUserCredentials(formData) {
  const username = formData.get('username');
  const password = formData.get('password');

  const users = await getUserCredentials(username);
  const user = users[0];
  if (!user) return { valid: false, error: 'Invalid credentials' };

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return { valid: false, error: 'Invalid credentials' };
  return { valid: true, user: { id: user.id, username: user.username } };
}

export async function registerUser(formData) {
  const username = formData.get('username');
  const password = formData.get('password');
  const fullName = formData.get('fullName');

  if (!username || !password) {
    return { error: 'Username and password are required' };
  }

  const existingUser = await checkUserExists(username);
  if (existingUser) {
    return { error: 'Username already exists' };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await createUser(username, hashedPassword, fullName);
    return { success: true };
  } catch (err) {
    console.error(err);
    return { error: 'Database error' };
  }
}