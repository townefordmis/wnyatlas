export function DiscoveryIcon({ kind }: { kind: string }) {
  const paths: Record<string, string> = {
    industry: "M4 27V12l8 5V9l8 6V4h5v23H4Zm4-5h2m5 0h2m5 0h1", atom: "M16 3c-4 0-5 26 0 26s4-26 0-26ZM5 9c-3 4 19 17 22 13S8 5 5 9Zm0 13c3 4 25-9 22-13S2 18 5 22Z",
    layers: "m3 11 13-7 13 7-13 7-13-7Zm0 7 13 7 13-7M3 24l13 7 13-7", water: "M3 10c5-7 8 7 13 0s8 7 13 0M3 18c5-7 8 7 13 0s8 7 13 0M3 26c5-7 8 7 13 0s8 7 13 0",
    school: "M4 28V13h24v15M1 13 16 3l15 10M13 28V18h6v10M8 17v3m16-3v3M16 7v3", home: "m2 15 14-12 14 12M6 12v17h20V12M13 29V19h6v10",
    air: "M3 10h18c9 0 6-10 1-6M3 17h23c8 0 5 12-1 8M3 24h10", bottle: "M12 3h8m-7 0v7l-5 7v12h16V17l-5-7V3M9 20h14", record: "M7 3h18v26H7V3Zm5 6h8m-8 6h8m-8 6h8M3 8h4M3 15h4M3 22h4",
  };
  return <svg viewBox="0 0 32 34" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d={paths[kind] ?? paths.record} /></svg>;
}
