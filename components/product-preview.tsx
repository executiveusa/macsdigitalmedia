import Image from "next/image";
import type { CaseStudy } from "@/lib/case-studies";

/**
 * Hero frame for Built Here product landing pages.
 *
 * Truth rule: a "real" preview is a captured screen of the actual software.
 * A "preview" is a labeled concept drawn in HTML. Concepts carry no client
 * names, no metrics and no money figures, and always show the Preview badge,
 * so nobody mistakes them for a live screen.
 */
export function ProductPreview({ study }: { study: CaseStudy }) {
  const preview = study.preview;
  if (!preview) return null;

  return (
    <figure className="macs-product-stage">
      <div className="macs-product-stage__frame">
        <div className="macs-product-stage__bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <strong>{study.name}</strong>
          {preview.kind === "preview" ? <em className="macs-product-stage__badge">Preview</em> : null}
        </div>
        <div className="macs-product-stage__screen">
          {preview.kind === "real" ? (
            <Image
              src={preview.image}
              alt={preview.caption}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 55vw"
              className="macs-product-stage__img"
            />
          ) : (
            <Concept slug={study.slug} />
          )}
        </div>
      </div>
      <figcaption className="macs-product-stage__caption">{preview.caption}</figcaption>
    </figure>
  );
}

function Concept({ slug }: { slug: string }) {
  if (slug === "pare") return <PareConcept />;
  if (slug === "posta-studio") return <PostaConcept />;
  if (slug === "foundry-fleet") return <FoundryConcept />;
  return null;
}

function PareConcept() {
  const checks = [
    "Clear on a phone",
    "One obvious next step",
    "Text easy to read",
    "No generic filler",
    "Security check",
  ];
  return (
    <div className="macs-concept macs-concept--pare" role="img" aria-label="Preview: a page next to its review checklist">
      <div className="macs-concept__page">
        <i className="macs-concept__line macs-concept__line--title" />
        <i className="macs-concept__line" />
        <i className="macs-concept__line macs-concept__line--short" />
        <i className="macs-concept__pill" />
        <i className="macs-concept__block" />
      </div>
      <div className="macs-concept__panel">
        <p className="macs-concept__label">Before it goes live</p>
        <ul>
          {checks.map((check) => (
            <li key={check}>
              <span aria-hidden="true">✓</span>
              {check}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PostaConcept() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const posts: Record<string, string[]> = {
    Mon: ["Instagram"],
    Tue: ["Facebook", "LinkedIn"],
    Thu: ["Instagram", "TikTok"],
    Fri: ["Facebook"],
    Sat: ["Instagram"],
  };
  return (
    <div className="macs-concept macs-concept--posta" role="img" aria-label="Preview: a week of scheduled posts on a calendar">
      <p className="macs-concept__label">This week</p>
      <div className="macs-concept__week">
        {days.map((day) => (
          <div className="macs-concept__day" key={day}>
            <span className="macs-concept__dayname">{day}</span>
            {(posts[day] ?? []).map((channel) => (
              <span className="macs-concept__post" key={channel}>
                {channel}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function FoundryConcept() {
  return (
    <div className="macs-concept macs-concept--foundry" role="img" aria-label="Preview: the helper waiting for your OK">
      <p className="macs-concept__label">Waiting for your OK</p>
      <div className="macs-concept__card">
        <strong>Reply to a new lead</strong>
        <span>Draft is ready. Nothing is sent until you say yes.</span>
        <div className="macs-concept__actions">
          <span className="macs-concept__yes">Approve</span>
          <span className="macs-concept__no">Not yet</span>
        </div>
      </div>
      <div className="macs-concept__card macs-concept__card--quiet">
        <strong>Pause an ad that isn&apos;t working</strong>
        <span>Nothing is spent or changed until you say yes.</span>
      </div>
    </div>
  );
}
