import type { APIRoute } from "astro";
import { portfolioData } from "@/data/portfolio";

export const GET: APIRoute = () => {
  const baseUrl = portfolioData.site.siteUrl;
  const lastMod = new Date().toISOString().split("T")[0];

  const urls = [
    { loc: `${baseUrl}/`, priority: "1.0" },
    ...portfolioData.selectedWorks.projects.map((project) => ({
      loc: `${baseUrl}/work/${project.slug}/`,
      priority: "0.8",
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
