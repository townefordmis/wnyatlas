import { buffaloSchoolCampuses } from "@/data/buffalo-school-research";
import { archiveGroups } from "@/lib/archive-groups";
import { publishedDiscoveries, discoveryPath } from "@/lib/discoveries";
import type { MetadataRoute } from "next";

import { accountabilityStories } from "@/data/accountability";
import { chemicalProfiles } from "@/data/chemicals";
import { featuredSites } from "@/data/featured-sites";
import { healthTopics, wnyCountyNames } from "@/data/health-platform";
import { communities } from "@/data/communities";
import { trails } from "@/data/trails";

const BASE_URL = "https://www.wnyatlas.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages: MetadataRoute.Sitemap = [
    {url:`${BASE_URL}/groups`,changeFrequency:"monthly",priority:0.8},
    ...archiveGroups.map(g=>({url:`${BASE_URL}/groups/${g.id}`,changeFrequency:"monthly" as const,priority:0.75})),
    ...buffaloSchoolCampuses.map(c=>({url:`${BASE_URL}/schools/${c.id}`,changeFrequency:"monthly" as const,priority:0.75})), 
    {url:`${BASE_URL}/discoveries`,changeFrequency:"monthly",priority:0.7},
    ...publishedDiscoveries().map(f=>({url:`${BASE_URL}${discoveryPath(f.id)}`,lastModified:f.reviewed,changeFrequency:"monthly" as const,priority:0.7})),
    { url: `${BASE_URL}/communities`, changeFrequency: "monthly", priority: 0.85 },
    ...communities.map((community) => ({ url: `${BASE_URL}/communities/${community.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${BASE_URL}/accountability`, lastModified: "2026-12-17", changeFrequency: "weekly", priority: 0.9 },
    ...accountabilityStories.map((story) => ({ url: `${BASE_URL}/accountability/${story.id}`, lastModified: story.checkedDate, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${BASE_URL}/research/canalside`, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/waterfront-school-blue-cross`, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/ub-reactor`, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/aro-corporation`, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE_URL}/research/waste-infrastructure`, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/pollution-on-store-shelves`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/pollution-on-store-shelves/teflon-legacy`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/early-industry`, lastModified: "2026-11-15", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/priorities`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE_URL}/research/burning-years`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/lead`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/lead/buffalo-water-lines`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/radiological/news`, changeFrequency: "weekly", priority: 0.8 },
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/places`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    { url: `${BASE_URL}/trails`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/updates`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/methodology`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/research/radiological/southtowns-slag`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE_URL}/research/radiological/carborundum-buffalo-avenue`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE_URL}/research/radiological/1979-pine-bowl-dossier`, changeFrequency: "monthly", priority: 0.7 },
    {
      url: `${BASE_URL}/chemicals`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/research/schools-industrial-sites`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/research/former-waterways`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/research/radiological-industry-fill`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/risks/airborne-exposure`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/enforcement`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/research-status`,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/health`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/health/cancer`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/health/neurological`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const placePages: MetadataRoute.Sitemap = featuredSites.map((site) => ({
    url: `${BASE_URL}/sites/${site.id}`,
    changeFrequency: "monthly",
    priority: 0.7,
    ...(site.image ? { images: [`${BASE_URL}${site.image.src}`] } : {}),
  }));

  const chemicalPages: MetadataRoute.Sitemap = chemicalProfiles.map(
    (chemical) => ({
      url: `${BASE_URL}/chemicals/${chemical.id}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const healthPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/health/explorer`, changeFrequency: "monthly", priority: 0.9 },
    ...healthTopics.map((topic) => ({ url: `${BASE_URL}/health/${topic.slug}`, changeFrequency: "monthly" as const, priority: 0.78 })),
    ...wnyCountyNames.map((county) => ({ url: `${BASE_URL}/health/county/${county.toLowerCase()}`, changeFrequency: "monthly" as const, priority: 0.82 })),
  ];

  const trailPages: MetadataRoute.Sitemap = trails.map((trail) => ({ url: `${BASE_URL}/trails/${trail.slug}`, changeFrequency: "monthly", priority: 0.7 }));
  return [
    ...publicPages, ...trailPages, ...healthPages, ...chemicalPages, ...placePages];
}
