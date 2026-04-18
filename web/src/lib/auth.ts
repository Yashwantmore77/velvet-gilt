import { RawUser, VelvetUser } from '@/data/user';

const API_URL = process.env.NEXT_PUBLIC_DUMMYJSON_API_URL || 'https://dummyjson.com';

/**
 * Adapter: Convert RawUser to UI-Safe VelvetUser.
 * This function also would set HTTP-only cookies in a real backend environment.
 */
const adaptUser = (raw: RawUser): VelvetUser => ({
  id:          raw.id,
  username:    raw.username,
  email:       raw.email,
  firstName:   raw.firstName,
  lastName:    raw.lastName,
  image:       raw.image,
  displayName: `${raw.firstName} ${raw.lastName}`,
});

/**
 * Perform login using DummyJSON credentials.
 */
export async function loginUser(username: string, password: string): Promise<VelvetUser> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username,
      password,
      expiresInMins: 60, // Authenticated session lasts 1 hour
    }),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'The Concierge could not verify these credentials.');
  }

  const raw = await res.json();
  
  // NOTE: In a production environment, 'raw.token' should be set as an HTTP-only cookie.
  // For DummyJSON, we will acknowledge the token but return only the adapted UI-Safe user.
  return adaptUser(raw);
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

  if (!res.ok) {
    throw new Error('Your session has expired. Please log in again.');
  }

  const raw = await res.json();
  return adaptUser(raw);
}
