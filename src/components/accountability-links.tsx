import Link from "next/link";
import { accountabilityStories } from "@/data/accountability";

export function AccountabilityLinks({ siteIds, storyIds = [] }: { siteIds: string[]; storyIds?: string[] }) {
  const stories = accountabilityStories.filter((story) => storyIds.includes(story.id) || story.siteIds.some((id) => siteIds.includes(id)));
  if (!stories.length) return null;
  return <aside className="accountability-method"><h2>Decisions, consequences and follow-up</h2><ul>{stories.map((story) => <li key={story.id}><Link href={`/accountability/${story.id}`}>{story.title}</Link> — {story.outcome}</li>)}</ul><p><Link href="/accountability">Explore the regional Accountability record →</Link></p></aside>;
}
