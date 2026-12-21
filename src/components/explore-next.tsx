import Link from "next/link";

const nextStories = {
  "buffalo-river": [
    { href: "/sites/bethlehem-steel", title: "How did steelmaking change the lakeshore?", description: "Explore a separate industrial landscape: the former Bethlehem Steel works." },
    { href: "/research/former-waterways", title: "Where did Buffalo’s old waterways go?", description: "Follow the history of buried slips, canals and changing shorelines." },
  ],
  "waterfront-school": [
    { href: "/research/former-waterways", title: "Where did Buffalo’s old waterways go?", description: "Follow the waterway theme beyond the school’s former canal slip." },
    { href: "/research/waterfront-school-blue-cross", title: "What happened next door?", description: "Read the separate school and former office-property records, with their distinct cleanup boundaries." },
  ],
  "ub-reactor": [
    { href: "/research/radiological-industry-fill", title: "Where else did the region work with radioactive materials?", description: "Compare Western New York’s separate industrial and research histories." },
    { href: "/research/waste-infrastructure#bird-island", title: "What does Bird Island treat?", description: "Explore a separate wastewater story. This link does not establish a route from the UB reactor." },
  ],
} as const;

export function ExploreNext({ story }: { story: keyof typeof nextStories }) {
  return <nav className="explore-next" aria-labelledby="explore-next-heading">
    <p className="eyebrow">Keep exploring</p>
    <h2 id="explore-next-heading">Explore next</h2>
    <div className="explore-next-grid">{nextStories[story].map(next => <Link key={next.href} href={next.href}>
      <h3>{next.title}</h3><p>{next.description}</p><span>Read the story →</span>
    </Link>)}</div>
  </nav>;
}
