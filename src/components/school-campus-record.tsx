import { ReadingDisclosure } from "@/components/reading-disclosure";
import { consolidateNearbyCleanupStories, documentedCampusHistory, existingAtlasSiteByCleanupCode, nearbySiteHistoryByCode, relationshipLabels, type BuffaloSchoolCampus } from "@/data/buffalo-school-research";
function campusLabel(campus: BuffaloSchoolCampus) {
  return campus.displayName ?? campus.schools.map((school) => school.name).join(" / ");
}

function locationLabel(value: string) {
  return value.toLocaleLowerCase().replace(/\b\w/g, (letter) =>
    letter.toLocaleUpperCase(),
  );
}

function uniqueStoryProjects(
  records: ReturnType<typeof consolidateNearbyCleanupStories>[number]["records"],
) {
  const projects = new Map<string, { name: string; date: string }>();
  records.forEach((record) =>
    record.projects.forEach((project) =>
      projects.set(`${project.name}|${project.date}`, project),
    ),
  );
  return Array.from(projects.values()).sort((a, b) =>
    `${a.date}-${a.name}`.localeCompare(`${b.date}-${b.name}`),
  );
}

function uniqueStoryContaminants(
  records: ReturnType<typeof consolidateNearbyCleanupStories>[number]["records"],
) {
  return Array.from(
    new Set(records.flatMap((record) => record.contaminants)),
  ).sort();
}

function storyRelationshipLabel(
  story: ReturnType<typeof consolidateNearbyCleanupStories>[number],
) {
  const distances = story.sites
    .map((site) => site.distanceFeet)
    .filter((distance): distance is number => typeof distance === "number");
  if (
    story.relationship === "within_500_ft_of_dec_boundary" &&
    distances.length
  ) {
    return `Official school point is approximately ${Math.min(...distances)} feet from the mapped DEC boundary`;
  }
  return relationshipLabels[story.relationship];
}


export function SchoolCampusRecord({campus:selected,headingLevel=3,showFullRecordLink=true,compactIdentity=false}:{campus:BuffaloSchoolCampus;headingLevel?:2|3;showFullRecordLink?:boolean;compactIdentity?:boolean}){ const Heading=headingLevel===2?"h2":"h3";const Subheading=headingLevel===2?"h3":"h4"; const history=documentedCampusHistory[selected.address];const nearbyStories=consolidateNearbyCleanupStories(selected.nearbyRemediationSites);return (        <article className="school-record">
          <ReadingDisclosure enabled={compactIdentity} id="campus-identification" className="archive-campus-identity" label="Original campus identification">
          <p className="record-label">Campus record</p>{showFullRecordLink&&<p><a href={`/schools/${selected.id}`}>Open full school record →</a></p>}
          <Heading>{campusLabel(selected)}</Heading>
          <p>
            {selected.address}, {locationLabel(selected.city)}, NY {selected.zip}
          </p>

          </ReadingDisclosure>
          {compactIdentity && <Heading>Property history and evidence</Heading>}

          {history ? (
            <section>
              <Subheading>{history.heading}</Subheading>
              <ul>{history.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
              <p>{history.completion}</p>
              <a href={history.sourceUrl} target="_blank" rel="noreferrer">
                {history.sourceLabel} ↗
              </a>
              {history.additionalSources?.map((source) => (
                <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
                  {source.label} ↗
                </a>
              ))}
            </section>
          ) : (
            <section>
              <Subheading>Previous use of this property</Subheading>
              <p>
                On-property historical use has not yet been reviewed for this
                campus. This does not mean that no earlier use existed.
              </p>
            </section>
          )}

          <section>
            <Subheading>Documented campus and cleanup-property relationship</Subheading>
            {nearbyStories.length ? (
              <ul className="nearby-records">
                {nearbyStories.map((story) => (
                  <li key={story.id}>
                    <strong>{story.title}</strong>
                    <span>
                      Supporting agency records:{" "}
                      {story.sites.map((site) => site.siteCode).join(" · ")}
                    </span>
                    <span>{storyRelationshipLabel(story)}</span>
                    {Array.from(
                      new Map(
                        story.sites
                          .map((site) => nearbySiteHistoryByCode[site.siteCode])
                          .filter(Boolean)
                          .map((siteHistory) => [
                            siteHistory.sourceUrl,
                            siteHistory,
                          ]),
                      ).values(),
                    ).map((siteHistory) => (
                      <div
                        className="nearby-site-history"
                        key={siteHistory.sourceUrl}
                      >
                        <p>{siteHistory.summary}</p>
                        <p><b>Documented status:</b> {siteHistory.status}</p>
                        <a
                          href={siteHistory.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {siteHistory.sourceLabel} ↗
                        </a>
                      </div>
                    ))}
                    {(() => {
                      const projects = uniqueStoryProjects(story.records);
                      const contaminants = uniqueStoryContaminants(story.records);
                      const availableDocuments = [
                        story.records.some(
                          (record) => record.hasCertificateOfCompletion,
                        ) && "Certificate of Completion",
                        story.records.some(
                          (record) => record.hasFinalEngineeringReport,
                        ) && "Final Engineering Report",
                        story.records.some(
                          (record) => record.hasSiteManagementPlan,
                        ) && "Site Management Plan",
                        story.records.some(
                          (record) => record.hasPeriodicReview,
                        ) && "Periodic Review",
                      ].filter(Boolean);
                      return (
                        <details>
                          <summary>
                            {story.sites.some((site) => site.siteCode.startsWith("USACE-"))
                              ? "Official agency investigation history"
                              : "Official cleanup history"}
                          </summary>
                          {story.records.some(
                            (record) => record.openDataStatus === "matched",
                          ) ? (
                            <>
                              {projects.length > 0 && (
                                <div>
                                  <b>Recorded project milestones</b>
                                  <ul>
                                    {projects.map((project) => (
                                      <li key={`${project.name}-${project.date}`}>
                                        {project.name || "Project record"}
                                        {project.date ? ` — ${project.date}` : ""}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {contaminants.length > 0 && (
                                <p>
                                  <b>
                                    {story.sites.some((site) =>
                                      site.siteCode.startsWith("USACE-"),
                                    )
                                      ? "Constituents and findings in the agency report:"
                                      : "Contaminants listed in the state dataset:"}
                                  </b>{" "}
                                  {contaminants.join(", ")}.
                                </p>
                              )}
                              <p>
                                <b>Documented records available:</b>{" "}
                                {availableDocuments.join(", ") ||
                                  "See the linked agency document collections"}.
                              </p>
                            </>
                          ) : (
                            <p>
                              This site was not matched in the state open-data
                              export. Its DEC map record remains linked for review.
                            </p>
                          )}
                          <p className="record-boundary-note">
                            These are agency database entries. Listing a
                            contaminant or milestone does not describe a school
                            exposure pathway or current school condition.
                          </p>
                        </details>
                      );
                    })()}
                    <span className="nearby-record-links">
                      {Array.from(
                        new Set(
                          story.sites
                            .map(
                              (site) =>
                                existingAtlasSiteByCleanupCode[site.siteCode],
                            )
                            .filter(Boolean),
                        ),
                      ).map((atlasId) => (
                        <a key={atlasId} href={`/sites/${atlasId}`}>
                          Full Atlas history →
                        </a>
                      ))}
                      {story.sites.map((site) => (
                        <a
                          key={site.siteCode}
                          href={site.detailUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {site.siteCode.startsWith("USACE-")
                            ? "USACE report"
                            : `DEC ${site.siteCode}`} ↗
                        </a>
                      ))}
                      {story.records
                        .filter(
                          (record) =>
                            record.decDocumentIndex &&
                            !record.documentIndexStatus.startsWith("unavailable"),
                        )
                        .map((record) => (
                          <a
                            key={`${record.siteCode}-documents`}
                            href={record.decDocumentIndex}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Documents {record.siteCode} ↗
                          </a>
                        ))}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                No qualifying cleanup-property relationship is attached to this
                campus record.
              </p>
            )}
          </section>
        </article>);}
