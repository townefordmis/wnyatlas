import { storyOpenings } from "@/data/story-openings";

export function StoryOpening({ story }: { story: keyof typeof storyOpenings }) {
  const opening = storyOpenings[story];
  return <section className="story-opening" aria-label="Story introduction">
    <h2>{opening.title}</h2>
    {opening.paragraphs.map((paragraph, index) => <div key={index}>
      <p>{paragraph.text}</p>
      <ul className="story-opening-sources" aria-label="Introduction sources">{paragraph.sources.map(source => <li key={source.url}><a href={source.url}>{source.label} ↗</a></li>)}</ul>
    </div>)}
    <p className="story-opening-limit">{opening.limitation}</p>
    <a className="story-opening-research" href={opening.research}>Full research and sources ↓</a>
  </section>;
}
