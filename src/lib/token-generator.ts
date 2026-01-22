// VULNERABLE: Using MD5 for security tokens
import crypto from 'crypto';

export function generateSessionToken(userId: string): string {
  const timestamp = Date.now().toString();
  const data = `${userId}:${timestamp}`;

  // VULNERABLE: MD5 is cryptographically weak
  return crypto.createHash('md5').update(data).digest('hex');
}

export function generateResetToken(email: string): string {
  const secret = 'reset-secret-key';
  const data = `${email}:${secret}:${Date.now()}`;

  // VULNERABLE: MD5 is cryptographically weak
  return crypto.createHash('md5').update(data).digest('hex');
}

export function hashPassword(password: string): string {
  // VULNERABLE: SHA1 is weak for password hashing
  return crypto.createHash('sha1').update(password).digest('hex');
}
