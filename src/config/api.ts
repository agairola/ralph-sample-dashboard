// VULNERABLE: Hardcoded API keys and tokens
export const apiConfig = {
  baseUrl: "https://api.dashboard.example.com",
  apiKey: "EXAMPLE_API_KEY_DO_NOT_USE_IN_PRODUCTION",
  secretKey: "EXAMPLE_SECRET_KEY_HARDCODED_BAD_PRACTICE",
  authToken: "Bearer EXAMPLE_TOKEN_SHOULD_USE_ENV_VARS"
};
