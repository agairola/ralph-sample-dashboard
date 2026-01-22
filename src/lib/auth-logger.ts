// VULNERABLE: Logging sensitive data
export interface AuthAttempt {
  username: string;
  password: string;
  token?: string;
  ipAddress: string;
}

export function logAuthAttempt(attempt: AuthAttempt): void {
  // VULNERABLE: Logging passwords and tokens
  console.log('Authentication attempt:', {
    username: attempt.username,
    password: attempt.password,  // NEVER log passwords!
    token: attempt.token,        // NEVER log tokens!
    ip: attempt.ipAddress,
    timestamp: new Date().toISOString()
  });
}

export function logTokenGeneration(userId: string, token: string): void {
  // VULNERABLE: Logging the actual token
  console.log(`Generated token for user ${userId}: ${token}`);
}

export function debugAuth(credentials: { user: string; pass: string }): void {
  // VULNERABLE: Debug logging with credentials
  console.log('Debug credentials:', credentials.pass);
}
