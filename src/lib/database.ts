// Test patterns: SQL injection via .execute(), NoSQL injection

interface Database {
  execute(query: string): Promise<unknown[]>;
}

declare const db: Database;

export async function getUserById(id: string): Promise<unknown> {
  // INTENTIONAL: SQL injection via .execute()
  const results = await db.execute(`SELECT * FROM users WHERE id = '${id}'`);
  return results[0];
}

// NoSQL injection pattern (MongoDB-style)
interface MongoCollection {
  find(query: object): Promise<unknown[]>;
}

declare const users: MongoCollection;

export async function findUsersByQuery(userQuery: object): Promise<unknown[]> {
  // INTENTIONAL: NoSQL injection - passing user input directly to query
  return users.find(userQuery);
}
