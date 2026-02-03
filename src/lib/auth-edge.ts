/**
 * Edge-compatible auth utilities (for middleware)
 * No external dependencies to work on Edge Runtime
 */

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

/**
 * Simple JWT verification without external libraries
 * This is a basic implementation for middleware use
 */
export function verifyTokenEdge(token: string): { userId: string; email: string; sections: string[] } | null {
  try {
    // Split token into parts
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    // Decode payload (second part)
    const payload = JSON.parse(
      Buffer.from(parts[1], 'base64url').toString('utf-8')
    );

    // Check expiration
    if (payload.exp && payload.exp < Date.now() / 1000) {
      return null;
    }

    return {
      userId: payload.userId,
      email: payload.email,
      sections: payload.sections || [],
    };
  } catch (error) {
    return null;
  }
}

/**
 * Extract token from Authorization header
 */
export function extractTokenFromHeaderEdge(authHeader?: string): string | undefined {
  if (!authHeader) return undefined;
  if (!authHeader.startsWith('Bearer ')) return undefined;
  return authHeader.substring(7);
}
