import { ExploreNext } from "@/components/explore-next";
import { socialMetadata } from "@/lib/social-metadata";
import { ShareControl } from "@/components/share-control";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { accountabilityStories } from "@/data/accountability";
import { featuredSites } from "@/data/featured-sites";

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() { return accountabilityStories.map(({ id }) => ({ id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params; const story = accountabilityStories.find((item) => item.id === id);
  return story ? { title: `${story.title} | Accountability`, description: story.summary, alternates: { canonical: `/accountability/${story.id}` }, ...socialMetadata(story.title, story.summary, `/accountability/${story.id}`, `/social/investigations/${story.id}`) } : {};
}

export default async function AccountabilityStoryPage({ params }: Props) {
  const { id } = await params; const story = accountabilityStories.find((item) => item.id === id);
  if (!story) notFound();
  const relatedSites = featuredSites.filter((site) => story.siteIds.includes(site.id));
  function refs(indexes: number[]) {
    return <span className="accountability-citations">{indexes.map((index) => <a key={index} href={story!.sources[index].url} title={story!.sources[index].title}>[{index + 1}]</a>)}</span>;
  }
  return <main className="accountability-page accountability-article"><SiteHeader />
    <header className="accountability-hero"><p className="eyebrow"><Link href="/accountability">Accountability</Link> · {story.counties.join(" / ")} County</p><h1>{story.title}</h1><p>{story.summary}</p><ShareControl path={`/accountability/${story.id}`} title={story.title} /><div className="accountability-tags"><span>{story.outcome}</span><span>{story.evidence}</span></div><p className="accountability-dates">Event: <time dateTime={story.eventDate}>{story.eventDateLabel ?? story.eventDate}</time> · Source published: {story.publishedDate} · Last checked: {story.checkedDate}</p></header>
    <div className="accountability-article-layout"><article>
      <section className="accountability-significance"><h2>Why this matters</h2><p>{story.significance}</p></section>
      {story.upcoming && <aside className="accountability-deadline"><strong>{story.upcoming.date}</strong><p>{story.upcoming.label}</p><a href={story.upcoming.sourceUrl}>Official case notice ↗</a></aside>}
      {story.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph} {refs(section.sourceIndexes)}</p>)}</section>)}
      {story.documents && <section><h2>The two indexed records</h2><div className="accountability-table-wrap"><table><thead><tr><th>Date</th><th>Record</th><th>Access status</th></tr></thead><tbody>{story.documents.map((document) => <tr key={document.date}><td>{document.date}</td><td>{document.description}</td><td>{document.access}</td></tr>)}</tbody></table></div><p>Original inventory {refs([0])}</p></section>}
      {story.people && <section><h2>Individual outcomes</h2><div className="accountability-table-wrap"><table><thead><tr><th>Person</th><th>Role</th><th>Documented outcome</th></tr></thead><tbody>{story.people.map((person) => <tr key={person.name}><td>{person.name}</td><td>{person.role}</td><td>{person.result}</td></tr>)}</tbody></table></div><p>Conviction and sentencing records {refs(story.sources.map((_, index) => index))}</p></section>}
      {story.money && <section><h2>Money and obligations</h2><div className="accountability-table-wrap"><table><thead><tr><th>Amount</th><th>Category</th><th>Status and limits</th></tr></thead><tbody>{story.money.map((item) => <tr key={`${item.amount}-${item.category}`}><td>{item.amount}</td><td>{item.category}</td><td>{item.status}</td></tr>)}</tbody></table></div><p>Amounts retain their stated categories. Components of a package are not additional totals. {refs(story.sources.map((_, index) => index))}</p></section>}
      {story.timeline.length > 0 && <section><h2>Timeline</h2><ol className="accountability-timeline">{story.timeline.map((event, index) => <li key={`${event.date}-${index}`}><time>{event.date}</time><p>{event.event} {refs(event.sourceIndexes)}</p></li>)}</ol></section>}
      <section><h2>Response and disposition</h2><p>{story.response} {refs(story.sources.map((_, index) => index))}</p></section>
      {story.unresolved.length > 0 && <section><h2>What remains unresolved</h2><ul>{story.unresolved.map((item) => <li key={item}>{item}</li>)}</ul></section>}
    </article><aside className="accountability-evidence"><p className="eyebrow">The record</p><h2>Authority and responsibility</h2><ul>{story.actors.map((actor) => <li key={actor}>{actor}</li>)}</ul><h2>Sources</h2><ol>{story.sources.map((source) => <li key={source.url}><a href={source.url}>{source.publisher}: {source.title} ↗</a></li>)}</ol>{relatedSites.length > 0 && <><h2>Related places</h2>{relatedSites.map((site) => <p key={site.id}><Link href={`/sites/${site.id}`}>{site.name} →</Link></p>)}</>}<p><Link href="/accountability">All accountability stories →</Link></p></aside></div>
  <ExploreNext path={`/accountability/${story.id}`}/></main>;
}
