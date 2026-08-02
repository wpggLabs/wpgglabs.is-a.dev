import { describe, expect, it } from "vitest";
import { PROJECTS } from "./projects";

describe("project publishing boundaries", () => {
  it("keeps project ids and billboard zones unique", () => {
    expect(new Set(PROJECTS.map((project) => project.id)).size).toBe(PROJECTS.length);
    expect(new Set(PROJECTS.map((project) => project.billboardZone)).size).toBe(PROJECTS.length);
  });

  it("never publishes repository coordinates for private projects", () => {
    for (const project of PROJECTS.filter((candidate) => !candidate.publicRepository)) {
      expect(project.repository, project.id).toBeUndefined();
    }
  });

  it("uses rooted paths for every internal project destination", () => {
    for (const project of PROJECTS) {
      for (const link of project.links ?? []) {
        if (!/^https?:/i.test(link.href)) expect(link.href, project.id).toMatch(/^\//);
      }
    }
  });
});
