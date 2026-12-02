type JsonLdProps = {
  /** A schema.org object or @graph wrapper to serialise into the page. */
  schema: Record<string, unknown>;
  /** Optional id for the script tag, useful when a page renders more than one block. */
  id?: string;
};

/**
 * Renders a <script type="application/ld+json"> tag containing structured data.
 *
 * This is a server component — the JSON is serialised into the initial HTML so
 * search engines can read it without executing JavaScript. Use it inside a
 * server component (e.g. a route's page.tsx), never a "use client" file.
 */
/**
 * Sanitiser for the serialised JSON-LD: escapes every character that could end
 * the <script> element or open markup (<, >, &) and the two line separators
 * that are invalid in inline scripts. The \uXXXX escapes are valid JSON, so
 * parsers read back exactly the same data.
 */
function sanitiseJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export default function JsonLd({ schema, id }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      id={id}
      // The payload is static, build-time data defined in code — never user input.
      dangerouslySetInnerHTML={{ __html: sanitiseJsonLd(schema) }}
    />
  );
}
