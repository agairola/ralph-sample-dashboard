// Test pattern: Insecure randomness for security-sensitive operations

export function generateToken(): string {
  // INTENTIONAL: Math.random() is not cryptographically secure
  return Math.random().toString(36).substring(2);
}

export function generateOTP(): string {
  // INTENTIONAL: Insecure random for OTP
  return Math.floor(Math.random() * 1000000).toString().padStart(6, "0");
}
