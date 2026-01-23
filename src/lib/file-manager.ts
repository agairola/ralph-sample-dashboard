// Test pattern: fs.readFile with unsanitized path

import * as fs from "fs/promises";

export async function readUserFile(filename: string): Promise<string> {
  // INTENTIONAL: Path traversal via async readFile
  const content = await fs.readFile(`./uploads/${filename}`, "utf-8");
  return content;
}
