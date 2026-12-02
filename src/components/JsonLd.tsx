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
export default function JsonLd({ schema, id }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      id={id}
      // The payload is static, build-time data defined in code — never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
