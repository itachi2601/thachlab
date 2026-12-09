import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { MO_PHONG_TRANG } from "@/lib/mo-phong-trang";
import { SITE_URL as SITE } from "@/lib/site";

// Bắt buộc với output: export — route sinh file tĩnh lúc build.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/lop-hoc/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE}/de-thi/`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/de-thi/on-hoc-ki/`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE}/mo-phong/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/blog/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/tin-tuc/`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE}/gioi-thieu/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/cai-app/`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE}/quy-che-hoc-tap/`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/dieu-khoan/`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/dang-ky/`, changeFrequency: "yearly", priority: 0.6 },
  ];

  const moPhong: MetadataRoute.Sitemap = MO_PHONG_TRANG.map((m) => ({
    url: `${SITE}/mo-phong/${m.slug}/`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const posts: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE}/blog/${post.slug}/`,
    lastModified: post.date,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...moPhong, ...posts];
}
