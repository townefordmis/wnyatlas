"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

import { accountabilityStories } from "@/data/accountability";
import { matchesAccountability } from "@/lib/accountability-search";

import { chemicalProfiles } from "@/data/chemicals";
import { featuredSites } from "@/data/featured-sites";
import { healthSearchCounties, healthSearchTopics } from "@/data/health-search-catalog";
import { getPublicSiteName } from "@/lib/site-name";
import { matchesSiteSearch } from "@/lib/site-search";

const MAX_RESULTS = 6;

const navigationItems = [
  { href: "/#map", label: "Map", match: "home" },
  { href: "/places", label: "Places", match: "places" },
  { href: "/trails", label: "Trails", match: "/trails" },
  { href: "/updates", label: "Updates", match: "/updates" },
  { href: "/chemicals", label: "Chemicals", match: "/chemicals" },
  { href: "/research/lead", label: "Lead", match: "/research/lead" },
  { href: "/research/burning-years", label: "Burning years", match: "/research/burning-years" },
  { href: "/research/early-industry", label: "Early industry", match: "/research/early-industry" },
  { href: "/research/pollution-on-store-shelves", label: "Store shelves", match: "/research/pollution-on-store-shelves" },
  { href: "/research/schools-industrial-sites", label: "Schools", match: "/research/schools-industrial-sites" },
  { href: "/research/former-waterways", label: "Waterways", match: "/research/former-waterways" },
  { href: "/research/radiological-industry-fill", label: "Radiological", match: "/research/radiological-industry-fill" },
  { href: "/risks/airborne-exposure", label: "Airborne risks", match: "/risks/airborne-exposure" },
  { href: "/health", label: "Health", match: "/health" },
  { href: "/accountability", label: "Accountability", match: "/accountability" },
  { href: "/#mission", label: "Mission", match: "" },
  { href: "/#about", label: "About", match: "" },
];

const routeLabels: Record<string, string> = {
  research: "Research",
  "burning-years": "The Burning Years",
  "early-industry": "Early industry: 1750–1900",
  "pollution-on-store-shelves": "Pollution on Store Shelves",
  "teflon-legacy": "The Teflon Legacy",
  lead: "Lead",
  "buffalo-water-lines": "Buffalo’s lead water lines",
  sites: "Places",
  chemicals: "Chemicals",
  trails: "Trails",
  health: "Health",
  risks: "Risks",
  "radiological-industry-fill": "Radiological investigation",
  radiological: "Radiological research",
  "southtowns-slag": "Southtowns slag",
  "black-creek-village": "Black Creek Village",
  "1979-pine-bowl-dossier": "1979 Pine Bowl dossier",
  "schools-industrial-sites": "Schools and environmental history",
  "former-waterways": "Changed waters",
};

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const breadcrumbSegments = pathname.split("/").filter(Boolean);

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return [];

    const placeResults = featuredSites
      .filter((site) => matchesSiteSearch(site, query))
      .map((site) => ({
        id: `place-${site.id}`,
        href: `/sites/${site.id}`,
        name: getPublicSiteName(site.name),
        detail: `${site.municipality} · ${site.county} County`,
        image: site.image,
      }));
    const accountabilityResults = accountabilityStories
      .filter((story) => matchesAccountability(story, query))
      .map((story) => ({ id: `accountability-${story.id}`, href: `/accountability/${story.id}`, name: story.title, detail: `Accountability · ${story.outcome}`, image: undefined }));
    if (/^(accountability|cover[ -]?ups?|corruption|fines|penalties)$/i.test(query.trim())) accountabilityResults.unshift({ id: "accountability-index", href: "/accountability", name: "Accountability: warnings, decisions and consequences", detail: "Regional public record", image: undefined });
    const chemicalResults = chemicalProfiles
      .filter((chemical) =>
        [
          chemical.name,
          chemical.family,
          chemical.overview,
          ...chemical.aliases,
        ].some((value) => value.toLowerCase().includes(normalizedQuery)),
      )
      .map((chemical) => ({
        id: `chemical-${chemical.id}`,
        href: `/chemicals/${chemical.id}`,
        name: chemical.name,
        detail: `Chemical guide · ${chemical.family}`,
        image: undefined,
      }));
    const healthResults = healthSearchTopics
      .filter((topic) => topic.some((value) => value.toLowerCase().includes(normalizedQuery)))
      .map(([slug, title]) => ({ id: `health-${slug}`, href: `/health/${slug}`, name: title, detail: "Public Health Atlas", image: undefined }));
    const countyHealthResults = healthSearchCounties
      .filter((county) => `${county} county health`.toLowerCase().includes(normalizedQuery))
      .map((county) => ({ id: `health-county-${county}`, href: `/health/county/${county.toLowerCase()}`, name: `${county} County health profile`, detail: "Public Health Atlas · County profile", image: undefined }));
    const prioritizeAccountability = /accountability|cover.?up|corrupt|withheld|withholding|obstruct|sentenc|penalt|fines?|false statement|kensington/i.test(query);
    return [...healthResults, ...countyHealthResults, ...chemicalResults, ...(prioritizeAccountability ? [...accountabilityResults, ...placeResults] : [...placeResults, ...accountabilityResults])].slice(0, MAX_RESULTS);
  }, [query]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (results[0]) {
      openSearchResult(results[0].href);
    }
  }

  function openSearchResult(href: string) {
    setIsFocused(false);
    setIsMenuOpen(false);
    setQuery("");
    router.push(href);
  }

  function isCurrentSection(match: string) {
    if (match === "home") return pathname === "/";
    if (match === "/accountability") return pathname.startsWith("/accountability") || pathname === "/enforcement";
    if (match === "places") return pathname === "/places" || pathname.startsWith("/sites/");
    return Boolean(match && (pathname === match || pathname.startsWith(`${match}/`)));
  }

  return (<>
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsMenuOpen(false);
      }}
    >
      <Link className="brand" href="/" aria-label="WNYAtlas home">
        <span className="brand-mark">WNY</span>
        <span>ATLAS</span>
      </Link>

      <nav
        id="main-navigation"
        className={`main-nav${isMenuOpen ? " is-open" : ""}`}
        aria-label="Main navigation"
      >
        {navigationItems.map((item) => {
          const isCurrent = isCurrentSection(item.match);
          return (
            <Link
              className={isCurrent ? "is-active" : undefined}
              href={item.href}
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => setIsMenuOpen(false)}
              key={item.href}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="header-tools">
        <form className="header-search" role="search" onSubmit={submitSearch}>
          <label className="visually-hidden" htmlFor="site-search">
            Search the atlas
          </label>
          <input
            id="site-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => {
              setIsFocused(true);
              setIsMenuOpen(false);
            }}
            onBlur={() => window.setTimeout(() => setIsFocused(false), 120)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setIsFocused(false);
            }}
            placeholder="Place, DEC number, or topic"
            autoComplete="off"
          />
          <button type="submit" disabled={results.length === 0}>
            Search
          </button>

          {isFocused && query.trim() && (
            <div className="header-search-results" aria-live="polite">
              {results.length > 0 ? (
                results.map((result) => (
                  <Link
                    key={result.id}
                    href={result.href}
                    onMouseDown={(event) => {
                      // Keep the input from blurring before a desktop click reaches the link.
                      if (event.button === 0) event.preventDefault();
                    }}
                    onPointerDown={(event) => {
                      // Touch browsers may blur and remove the results before `click` fires.
                      if (event.pointerType !== "mouse") {
                        event.preventDefault();
                        openSearchResult(result.href);
                      }
                    }}
                    onClick={(event) => {
                      if (
                        event.button !== 0 ||
                        event.metaKey ||
                        event.ctrlKey ||
                        event.shiftKey ||
                        event.altKey
                      ) {
                        return;
                      }
                      event.preventDefault();
                      openSearchResult(result.href);
                    }}
                  >
                    {result.image && (
                      <Image
                        src={result.image.src}
                        alt=""
                        aria-hidden="true"
                        width={72}
                        height={72}
                      />
                    )}
                    <strong>{result.name}</strong>
                    <span>{result.detail}</span>
                  </Link>
                ))
              ) : (
                <p>No matching places or chemicals found.</p>
              )}
            </div>
          )}
        </form>
        <span className="edition">Founding edition · 2026</span>
      </div>

      <button
        className="mobile-menu-toggle"
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
        onClick={() => {
          setIsFocused(false);
          setIsMenuOpen((value) => !value);
        }}
      >
        <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
        {isMenuOpen ? "Close" : "Menu"}
      </button>
    </header>
    {breadcrumbSegments.length > 1 && (
      <nav className="site-breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        {breadcrumbSegments.map((segment, index) => {
          const href = `/${breadcrumbSegments.slice(0, index + 1).join("/")}`;
          const site = segment === breadcrumbSegments.at(-1) ? featuredSites.find((item) => item.id === segment) : undefined;
          const label = site ? getPublicSiteName(site.name) : routeLabels[segment] ?? segment.replaceAll("-", " ");
          const current = index === breadcrumbSegments.length - 1;
          return <span className="breadcrumb-item" key={href}>{current ? <span aria-current="page">{label}</span> : <Link href={href}>{label}</Link>}{!current && <span aria-hidden="true">/</span>}</span>;
        })}
      </nav>
    )}
  </>
  );
}
