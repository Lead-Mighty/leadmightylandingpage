// The HRMS repo, for its app, its signed-in session, Playwright and the
// made-up documents the AI reads. Beside this repo unless HRMS_REPO says otherwise.
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const HR = path.resolve(process.env.HRMS_REPO ?? path.join(ROOT, "../LeadMightyHR"));
