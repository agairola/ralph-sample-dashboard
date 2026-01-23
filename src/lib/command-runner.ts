// Test patterns: execSync, spawn with shell:true

import { execSync, spawn } from "child_process";

export function runSyncCommand(command: string): string {
  // INTENTIONAL: execSync with user input
  return execSync(command).toString();
}

export function runWithShell(cmd: string, args: string[]): void {
  // INTENTIONAL: spawn with shell: true
  spawn(cmd, args, { shell: true });
}
