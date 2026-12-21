import Link from "next/link";
import { trails } from "@/data/trails";

export function TrailInvitation({ siteId }: { siteId: string }) {
  const related = trails.filter(trail => trail.places.some(place => place.slug === siteId));
  if (!related.length) return null;
  return <nav id="story-trails" className="trail-invitation" aria-label="Follow a curated trail">
    <p className="eyebrow">{related.length === 1 ? "Follow this trail" : "Follow a trail"}</p>
    <ul>{related.map(trail => <li key={trail.slug}><Link href={`/trails/${trail.slug}`}>
      <strong>{trail.title}</strong><span>{trail.places.length} place stories · Open the trail →</span>
    </Link></li>)}</ul>
    <p className="trail-invitation-note">Each place keeps its own history, sources and evidence limits.</p>
  </nav>;
}
