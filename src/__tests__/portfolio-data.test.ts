import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  getNextProject,
  getProjectBySlug,
  portfolioData,
} from "@/data/portfolio";

describe("portfolioData integrity", () => {
  it("contains 4 featured projects with unique slugs and valid dimensions", () => {
    const { projects } = portfolioData.selectedWorks;
    expect(projects).toHaveLength(4);

    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(4);

    for (const project of projects) {
      expect(project.thumbnailWidth).toBeGreaterThan(0);
      expect(project.thumbnailHeight).toBeGreaterThan(0);
    }
  });

  it("contains 4 expertise categories with capabilities and icons", () => {
    const { items } = portfolioData.expertise;
    expect(items).toHaveLength(4);
    for (const item of items) {
      expect(item.capabilities.length).toBeGreaterThanOrEqual(3);
      expect(["compass", "layout", "aperture", "layers"]).toContain(item.icon);
    }
  });

  it("has valid contact email and social channels", () => {
    expect(portfolioData.profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    const platforms = portfolioData.socials.map((s) => s.platform);
    expect(platforms).toEqual(["email", "instagram", "linkedin"]);
    for (const social of portfolioData.socials) {
      expect(social.href).not.toBe("#");
      expect(social.href.length).toBeGreaterThan(3);
    }
  });

  it("contains zero lorem ipsum placeholder text", () => {
    const serialized = JSON.stringify(portfolioData).toLowerCase();
    expect(serialized).not.toContain("lorem ipsum");
    expect(serialized).not.toContain("dolor sit amet");
  });

  it("references existing optimized .webp images inside public/images and zero leftover .jpg files", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    const imagesDir = path.join(publicDir, "images");
    const filesOnDisk = fs.readdirSync(imagesDir);
    expect(filesOnDisk.some((file) => file.endsWith(".jpg"))).toBe(false);

    const imagePaths = new Set<string>([
      portfolioData.site.ogImage,
      portfolioData.hero.portrait.src,
      portfolioData.hero.supportingImage.src,
      portfolioData.about.primaryImage.src,
      portfolioData.about.supportingImage.src,
      portfolioData.expertise.studioImage.src,
    ]);

    for (const project of portfolioData.selectedWorks.projects) {
      imagePaths.add(project.thumbnail);
      for (const galleryImage of project.gallery) {
        imagePaths.add(galleryImage.src);
      }
    }

    for (const imgPath of imagePaths) {
      expect(imgPath.startsWith("/images/")).toBe(true);
      expect(imgPath.endsWith(".webp")).toBe(true);
      const diskPath = path.join(publicDir, imgPath.replace(/^\//, ""));
      expect(fs.existsSync(diskPath)).toBe(true);
    }
  });

  it("provides a custom SVG favicon in public/favicon.svg", () => {
    const faviconPath = path.resolve(process.cwd(), "public", "favicon.svg");
    expect(fs.existsSync(faviconPath)).toBe(true);
    const content = fs.readFileSync(faviconPath, "utf-8");
    expect(content).toContain("<svg");
    expect(content).toContain("#20211E");
  });

  it("resolves project lookup and cyclic next project helpers", () => {
    const first = getProjectBySlug("kanso-botanicals");
    expect(first?.title).toBe("Kanso Botanicals");
    expect(getProjectBySlug("non-existent-slug")).toBeUndefined();

    const lastSlug = portfolioData.selectedWorks.projects[3]?.slug ?? "";
    const wrapped = getNextProject(lastSlug);
    expect(wrapped.slug).toBe(portfolioData.selectedWorks.projects[0]?.slug);
  });
});
