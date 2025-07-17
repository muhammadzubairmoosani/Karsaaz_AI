import { cookies } from 'next/headers';

/**
 * Server-side function to check if user is authenticated
 * @returns {boolean} True if user has valid auth token
 */
export async function isAuthenticatedServer(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth_token');
    
    if (!authToken?.value) {
      return false;
    }

    // TODO: In production, you might want to verify the token with your backend
    // For now, we'll just check if the token exists
    return true;
  } catch (error) {
    console.error('Error checking server-side authentication:', error);
    return false;
  }
}

/**
 * Server-side function to get user token
 * @returns {string | null} Auth token or null if not found
 */
export async function getAuthTokenServer(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth_token');
    return authToken?.value || null;
  } catch (error) {
    console.error('Error getting server-side auth token:', error);
    return null;
  }
}

/**
 * Server-side function to check if user is authenticated
 * @returns {boolean} True if user is authenticated
 */
export async function requireAuthServer(): Promise<boolean> {
  const isAuth = await isAuthenticatedServer();
  
  if (!isAuth) {
    // In Next.js App Router, you would typically use redirect() here
    // But since this is a utility function, we return false
    // The calling component should handle the redirect
    return false;
  }
  
  return true;
} 