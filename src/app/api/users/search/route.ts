// VULNERABLE: SQL injection via template literal
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') || '';

  // Simulated database query - VULNERABLE
  const sqlQuery = `SELECT * FROM users WHERE name LIKE '%${query}%' OR email LIKE '%${query}%'`;

  console.log('Executing query:', sqlQuery);

  // Mock response
  return NextResponse.json({
    query: sqlQuery,
    results: [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ]
  });
}
