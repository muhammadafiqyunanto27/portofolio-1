import type { APIRoute } from "astro";
import { portfolioData } from "@/data/portfolio";

export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /

Sitemap: ${portfolioData.site.siteUrl}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
