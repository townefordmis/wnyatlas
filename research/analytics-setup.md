# WNYAtlas traffic analytics

The website uses the official Next.js Google Analytics integration. The configured
public Measurement ID is `G-2MQS4VS1PP`, supplied December 3, 2026. It loads only
in production builds with a valid Measurement ID, on
`www.wnyatlas.com` or `wnyatlas.com`. Vercel preview builds are also excluded.
The existing public visitor counter remains a separate counter.

The source includes this public ID as its default, so the next deployment needs no
additional hosting configuration. `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` optionally
overrides it; an explicitly blank value disables tracking. Environment overrides
take effect at build time. Verify live collection in the property's Realtime report
after deployment; a successful build alone does not verify event receipt by Google.

## Activate

1. Open [Google Analytics](https://analytics.google.com/) and create the WNYAtlas property. Use the Eastern reporting time zone.
2. Add a Web stream for `https://www.wnyatlas.com`. Copy its `G-…` Measurement ID.
3. In that stream's Enhanced measurement settings, leave page views and page changes based on browser history events enabled. Next.js navigation uses history changes; do not install a second tag or a second manual page-view handler.
4. Rebuild/redeploy the updated website. The supplied ID is already configured in source. For another stream, set `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` in the production hosting environment and rebuild. The ID is public configuration, not an account password or API secret.
5. Visit the public site and navigate between pages. Check Analytics Realtime or Google Tag Assistant for the visit and one page-view event per navigation. No live collection is verified until the real ID and deployment are available.

## Where traffic comes from

Open Reports → Acquisition → Traffic acquisition and select **Session source / medium**.
This distinguishes search, referring websites, social and email where attribution is available.
Use User acquisition for first-time acquisition instead. Direct/none may include visits whose
referrer was unavailable; it is not necessarily someone typing the address.

Tag links shared in a newsletter or social post consistently, for example:

`https://www.wnyatlas.com/research/burning-years?utm_source=facebook&utm_medium=social&utm_campaign=burning_years`

Use lower-case source/medium values. Tag incoming shared links, not internal navigation,
and keep personal information out of campaign values. Historical traffic cannot be reconstructed
by installing a new tag. Google Search Console (the site already has its verification tag)
can separately show search queries once its property is verified and accessible.

## References checked December 3, 2026

- [Google: create a property and Web stream](https://support.google.com/analytics/answer/9304153?hl=en)
- [Google: traffic acquisition](https://support.google.com/analytics/answer/12923437)
- [Next.js: Google Analytics and automatic pageviews](https://nextjs.org/docs/app/guides/third-party-libraries#google-analytics)
