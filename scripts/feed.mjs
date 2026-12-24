const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const date = (day) => new Date(day + "T00:00:00Z").toUTCString();

/** The changelog as RSS. */
export function feed(entries) {
  const items = entries.map(({ id, date: day, part, version, title, text, changes }) => {
    const link = `https://sokmo.io/changelog/#${id}`;
    const body = [text && `<p>${escape(text)}</p>`, changes.length && `<ul>${changes.map(([kind, words]) => `<li>${kind}: ${escape(words)}</li>`).join("")}</ul>`];
    return `    <item>
      <title>${escape([part, version].filter(Boolean).join(" ") + ": " + title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${date(day)}</pubDate>
      <description>${escape(body.filter(Boolean).join(""))}</description>
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sokmo changelog</title>
    <link>https://sokmo.io/changelog/</link>
    <atom:link href="https://sokmo.io/changelog.xml" rel="self" type="application/rss+xml"/>
    <description>What is new, better and fixed in the Sokmo panel and its agent.</description>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>
`;
}
