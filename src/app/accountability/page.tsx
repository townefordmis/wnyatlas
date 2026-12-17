import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { AccountabilityIndex } from "@/components/accountability-index";
import { emptyAccountabilityFilters, type AccountabilityFilters } from "@/lib/accountability-search";
import { accountabilityStories, accountabilityCheckedDate } from "@/data/accountability";

export const metadata: Metadata = { title: "Accountability: Warnings, Decisions and Consequences", description: "Follow Western New York environmental warnings, disclosure disputes, investigations, prosecutions, public costs and cleanup outcomes.", alternates: { canonical: "/accountability" } };

export default async function AccountabilityPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const initialFilters = { ...emptyAccountabilityFilters };
  for (const key of Object.keys(initialFilters) as (keyof AccountabilityFilters)[]) if (typeof params[key] === "string") initialFilters[key] = params[key] as string;
  const upcoming = accountabilityStories.filter((story) => story.upcoming);
  const counties = new Set(accountabilityStories.flatMap((story) => story.counties));
  return <main className="accountability-page"><SiteHeader />
    <header className="accountability-hero"><p className="eyebrow">Accountability in the public record</p><h1>Who knew. Who decided. What changed.</h1><p>Warnings, disclosure disputes, public decisions, prosecutions, fines and the follow-through after contamination. Trace the evidence and the consequences across Western New York.</p><div className="accountability-hero-links"><a href="#records">Explore the records ↓</a><Link href="/accountability/love-canal-disclosure">Love Canal: the withholding record →</Link></div></header>
    <section className="accountability-summary" aria-label="Accountability coverage"><div><strong>{accountabilityStories.length}</strong><span>documented stories</span></div><div><strong>{counties.size}</strong><span>counties represented</span></div><div><strong>{accountabilityStories.filter((story) => story.enforcement).length}</strong><span>enforcement proceedings</span></div><div><strong>{accountabilityCheckedDate}</strong><span>last verification date</span></div></section>
    <section className="accountability-intro"><div><p className="eyebrow">Read the result as well as the allegation</p><h2>A public record larger than a list of fines.</h2></div><div><p>A community warning, a decision to investigate, a completed cleanup and an unanswered commitment all belong here. Private misconduct and government decisions are identified separately.</p><p>Charges are allegations; convictions and judgments establish specific findings. Settlement terms, money paid, suspended amounts and waived penalties are labeled individually. Missing records remain unknown. The two indexed Love Canal memoranda are not presented as recovered full texts.</p><p>Coverage is selective and growing. Each story identifies its sources, event date, publication date and last check. A place without a story here has not been cleared of incidents or violations.</p></div></section>
    <section className="accountability-upcoming" aria-label="Scheduled events at last verification"><p className="eyebrow">Scheduled at the last verification · {accountabilityCheckedDate}</p>{upcoming.map((story) => <article key={story.id}><time dateTime={story.upcoming!.date}>{story.upcoming!.date}</time><div><h2><Link href={`/accountability/${story.id}`}>{story.title}</Link></h2><p>{story.upcoming!.label}</p><a href={story.upcoming!.sourceUrl}>Official date and case notice ↗</a></div></article>)}<p>Only source-supported dates are listed. Historical comment windows in older records are not presented as open.</p></section>
    <AccountabilityIndex stories={accountabilityStories} initialFilters={initialFilters} />
    <section className="accountability-method"><h2>Follow the wider record</h2><p><Link href="/updates">Recent Atlas updates</Link> · <Link href="/research-status">Research coverage</Link> · <Link href="/enforcement">Financial enforcement amounts</Link> · <Link href="/places">All place histories</Link></p></section>
  </main>;
}
