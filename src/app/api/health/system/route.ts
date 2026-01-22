// VULNERABLE: Command injection via exec
import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const metric = searchParams.get('metric') || 'disk';

  // VULNERABLE: User input directly in shell command
  const command = metric === 'disk'
    ? 'df -h'
    : `top -l 1 | grep ${metric}`;

  try {
    const { stdout } = await execAsync(command);
    return NextResponse.json({
      metric,
      timestamp: new Date().toISOString(),
      data: stdout
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get metrics' }, { status: 500 });
  }
}
