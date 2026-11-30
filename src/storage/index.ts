import type { Project } from "../types";
import { readdir, unlink } from "fs/promises";
import path from "path";

const DATA_DIR = path.join(import.meta.dir, "../../data");

// TODO: Return crypto.randomUUID()
export function generateId(): string {
  return crypto.randomUUID();
}

// TODO: Write project as JSON to /data/<project.id>.json using Bun.write()
export async function saveProject(project: Project): Promise<void> {
  const filePath = `data/${project.id}.json`;

  await Bun.write(filePath, JSON.stringify(project, null, 2));
}

// TODO: Read /data/<id>.json using Bun.file(), return null if not found
export async function loadProject(id: string): Promise<Project | null> {
  const filePath = `data/${id}.json`;
  const file = Bun.file(filePath);

  if (!(await file.exists())) {
    return null;
  }

  return await file.json();
}

// TODO: Read all .json files from /data/, parse each, return as array
export async function listProjects(): Promise<Project[]> {
  const files = await readdir("data");

  const jsonFiles = files.filter((file) => file.endsWith(".json"));

  const projects = await Promise.all(
    jsonFiles.map(async (file) => {
      return (await Bun.file(`data/${file}`).json()) as Project;
    }),
  );

  return projects;
}

// TODO: Delete /data/<id>.json using unlink(). Don't throw if missing.
export async function deleteProject(id: string): Promise<void> {
  try {
    await unlink(`data/${id}.json`);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      throw error;
    }
    console.log("ERROR WHILE DELETING FILE: ", error);
  }
}
