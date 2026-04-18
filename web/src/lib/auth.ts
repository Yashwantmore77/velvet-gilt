import { VelvetUser } from '@/data/user';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * Perform login using our Node.js backend.
 */
export async function loginUser(email: string, password: string): Promise<{ user: VelvetUser; token: string }> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email, // Our backend uses email for login
      password,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'The Concierge could not verify these credentials.');
  }

  // data = { message, token, user }
  return {
    user: data.user,
    token: data.token
  };
}

/**
 * Register a new user using our Node.js backend.
 */
export async function registerUser(userData: any): Promise<{ user: VelvetUser; token: string }> {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Registration failed.');
  }

  return {
    user: data.user,
    token: data.token
  };
}

/**
 * Re-fetch the current user's profile to verify token validity.
 */
export async function getCurrentUser(token: string): Promise<VelvetUser> {
  const res = await fetch(`${API_URL}/auth/me`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Your session has expired. Please log in again.');
  }

  return data.user;
}
