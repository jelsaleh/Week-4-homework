import { describe, it, expect } from "vitest";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

// Skills gate — Week 5 homework: the Week 1 Claude Skills must stay present and valid.
// If a skill is deleted, or loses its name / description / body, these checks go red —
// so a push that breaks a skill does NOT pass.

const SKILLS_DIR = join(process.cwd(), ".claude", "skills");
const REQUIRED_SKILLS = ["security", "reliability", "accessibility", "qa-testing"];

function readSkill(name: string): string {
  return readFileSync(join(SKILLS_DIR, name, "SKILL.md"), "utf8");
}

// Pull the "key: value" lines out of the top --- frontmatter --- block.
function frontmatter(md: string): Record<string, string> {
  const match = md.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const out: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) out[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return out;
}

describe("Skills gate — Week 1 skills are present and valid", () => {
  for (const name of REQUIRED_SKILLS) {
    describe(`skill: ${name}`, () => {
      it("exists as .claude/skills/<name>/SKILL.md", () => {
        expect(existsSync(join(SKILLS_DIR, name, "SKILL.md"))).toBe(true);
      });

      it("has a matching name and a real description", () => {
        const fm = frontmatter(readSkill(name));
        expect(fm.name).toBe(name);
        expect(fm.description?.length ?? 0).toBeGreaterThan(20);
      });

      it("has real content after the frontmatter", () => {
        const body = readSkill(name).replace(/^---\n[\s\S]*?\n---/, "").trim();
        expect(body.length).toBeGreaterThan(50);
      });
    });
  }

  it("every skill folder actually contains a SKILL.md", () => {
    if (!existsSync(SKILLS_DIR)) throw new Error(".claude/skills is missing");
    // Only look at real sub-folders (ignore stray files like macOS .DS_Store).
    const folders = readdirSync(SKILLS_DIR, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name);
    for (const entry of folders) {
      expect(
        existsSync(join(SKILLS_DIR, entry, "SKILL.md")),
        `${entry} is missing SKILL.md`,
      ).toBe(true);
    }
  });
});
