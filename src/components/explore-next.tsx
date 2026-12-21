import Link from "next/link";
import nextLinks from "@/data/explore-next-links.json";

type NextStory = { href: string; title: string; description: string; context: string };
const linksByPath: Record<string, NextStory[]> = nextLinks;

export function ExploreNext({ path }: { path: string }) {
  const links = linksByPath[path];
  if (!links?.length) return null;
  return <nav className="explore-next" aria-labelledby="explore-next-heading" data-explore-path={path}>
    <p className="eyebrow">Keep exploring</p>
    <h2 id="explore-next-heading">Explore next</h2>
    <div className="explore-next-grid">{links.map(next => <Link key={next.href} href={next.href}>
      <small className="explore-next-context">{next.context}</small>
      <h3>{next.title}</h3><p>{next.description}</p><span>Read the story →</span>
    </Link>)}</div>
  </nav>;
}
