// Reads the environment variables the app needs.
// There are no fallback values on purpose: a missing secret must stop the app.

export function getMongoUri() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is missing. Copy .env.example to .env.local and fill it in.");
  }
  // Atlas gives an address without a database name. MongoDB would then silently
  // use a database called "test".
  if (!/^mongodb(\+srv)?:\/\/[^/]+\/[^/?]+/.test(uri)) {
    throw new Error("MONGODB_URI has no database name. Add it after the host: ...mongodb.net/unirent?...");
  }
  return uri;
}

export function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET is missing or shorter than 32 characters. See .env.example.");
  }
  return secret;
}
