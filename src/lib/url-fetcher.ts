// Test pattern: Server-Side Request Forgery

export async function fetchFromUrl(url: string): Promise<string> {
  // INTENTIONAL: SSRF - fetching user-provided URL without validation
  const response = await fetch(url);
  return response.text();
}

export async function proxyRequest(targetUrl: string): Promise<Response> {
  // INTENTIONAL: SSRF - no allowlist check
  return fetch(targetUrl, {
    headers: { "X-Forwarded-For": "internal" },
  });
}
