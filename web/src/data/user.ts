/**
 * Raw user data returned from the DummyJSON /auth/login endpoint.
 */
export interface RawUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  token: string;
  refreshToken?: string;
}

/**
 * Branded user profile data for use within the Velvet & Gilt UI.
 * Rules: Never store raw JWT tokens in this persistent state.
 */
export interface VelvetUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string; // The Artisanal Avatar
  displayName: string;
}
