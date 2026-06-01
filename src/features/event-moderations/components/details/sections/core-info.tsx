import { BadgeCheck, GlobeIcon, InfoIcon, LockIcon } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import sanitizeHtml from "sanitize-html";

import { formatDate } from "@/features/event-moderations/components/details/helpers";

import type { EventDetail, Json } from "../../../types";
import { KeyValue, Panel, Pill, SectionLabel } from "../ui-primitives";

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat([
    "img",
    "figure",
    "figcaption",
    "details",
    "summary",
    "mark",
    "del",
    "ins",
    "kbd",
    "sup",
    "sub",
    "video",
    "source",
    "iframe",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
  ]),
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    "*": ["class", "style", "id"],
    img: ["src", "alt", "title", "width", "height", "loading"],
    iframe: ["src", "width", "height", "frameborder", "allowfullscreen"],
    video: ["src", "controls", "width", "height"],
    source: ["src", "type"],
    a: ["href", "target", "rel", "title"],
    td: ["colspan", "rowspan"],
    th: ["colspan", "rowspan", "scope"],
  },
  allowedSchemes: ["http", "https", "mailto", "data"],
  // Strip script tags entirely
  exclusiveFilter: (frame) => frame.tag === "script",
};

function HtmlRenderer({ html }: { html: string }) {
  const clean = sanitizeHtml(html, SANITIZE_OPTIONS);
  return (
    <div
      className="rich-content whitespace-pre-wrap"
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}

/** Renders a plain markdown string using react-markdown with GFM + raw HTML support */
function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown className="rich-content" remarkPlugins={[remarkGfm]}>
      {content}
    </ReactMarkdown>
  );
}

function FullDescRenderer({ fullDesc }: { fullDesc: Json }) {
  if (!fullDesc) return null;

  // Case 1: plain markdown string
  if (typeof fullDesc === "string") {
    return <MarkdownRenderer content={fullDesc} />;
  }

  if (typeof fullDesc === "object" && !Array.isArray(fullDesc)) {
    const doc = fullDesc as Record<string, unknown>;

    // Case 2a: ProseMirror { type: "doc", content: "<html string>" }
    if (doc.type === "doc" && typeof doc.content === "string") {
      return <HtmlRenderer html={doc.content} />;
    }

    // Case 2b: Tiptap JSON { type: "doc", content: [...nodes] }
    // Gracefully fall through to JSON display; integrate @tiptap/react
    // generateHTML() here if you want native Tiptap JSON rendering.
  }

  // Case 3: unknown shape — pretty print
  return (
    <pre className="whitespace-pre-wrap rounded bg-neutral-100 p-2 text-[10px] text-neutral-600">
      {JSON.stringify(fullDesc, null, 2)}
    </pre>
  );
}

interface Props {
  data: EventDetail;
}

export function CoreInfoSection({ data }: Props) {
  return (
    <Panel className="overflow-hidden">
      <SectionLabel
        icon={<InfoIcon className="h-4 w-4" />}
        label="Event Information"
        accent
      />

      {data.banner_url && (
        <div className="mb-3 overflow-hidden rounded-[3px] border border-neutral-200">
          <img
            src={data.banner_url}
            alt="Event banner"
            className="h-24 w-full object-cover"
          />
        </div>
      )}

      <div className="space-y-0">
        <KeyValue
          label="Name"
          value={<span className="font-semibold">{data.name}</span>}
        />

        {data.slug && <KeyValue label="Slug" value={`/${data.slug}`} mono />}

        <KeyValue
          label="Type"
          value={
            <Pill className="bg-blue-50 text-blue-700 border border-blue-200">
              {data.event_type}
            </Pill>
          }
        />

        {data.event_type === "personal" && (
          <KeyValue
            label="Template"
            value={
              <Pill className="bg-neutral-100 text-neutral-700 border border-neutral-200 capitalize">
                {data.template.replace("_", " ")}
              </Pill>
            }
          />
        )}

        <KeyValue
          label="Visibility"
          value={
            <span className="flex items-center justify-end gap-1">
              {data.visibility === "public" ? (
                <>
                  <GlobeIcon className="h-3 w-3 text-emerald-600" />
                  <span>Public</span>
                </>
              ) : (
                <>
                  <LockIcon className="h-3 w-3 text-neutral-500" />
                  <span>Private</span>
                </>
              )}
            </span>
          }
        />

        <KeyValue
          label="Pricing"
          value={
            <Pill
              className={
                data.pricing_model === "paid"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-neutral-100 text-neutral-700 border-neutral-200"
              }
            >
              {data.pricing_model === "paid" ? "Paid" : "Free"}
            </Pill>
          }
        />

        <KeyValue
          label="Published"
          value={
            data.is_published ? (
              <span className="flex items-center justify-end gap-1 text-emerald-700 font-medium">
                <BadgeCheck className="h-3 w-3" />
                Live
              </span>
            ) : (
              <span className="text-neutral-500">Draft</span>
            )
          }
        />

        {data.published_at && (
          <KeyValue
            label="Published at"
            value={formatDate(data.published_at)}
          />
        )}
      </div>

      {data.short_desc && (
        <div className="mt-3 border-t border-neutral-200 pt-3">
          <p className="break-words text-[11px] leading-relaxed text-neutral-600">
            {data.short_desc}
          </p>
        </div>
      )}

      {data.full_desc && (
        <div className="mt-2 w-full min-w-0">
          <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            Description
          </p>
          {/* Wrapper: clean border, subtle bg, overflow-safe */}
          <div className="w-full min-w-0 overflow-hidden rounded-[3px] border border-neutral-200 bg-white p-3">
            <FullDescRenderer fullDesc={data.full_desc} />
          </div>
        </div>
      )}
    </Panel>
  );
}
