import { Fragment, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AMBIENTALIA_PATHS,
  MARINA_EMAIL,
  type AmbientaliaLocale,
  type AnsenuzaCopy,
} from "@/lib/data/ambientalia-content";

export function TitleStroke({ tone = "green" }: { tone?: "green" | "turquoise" }) {
  const stroke = tone === "turquoise" ? "#44adb7" : "#559833";
  return (
    <svg className="amb-stroke" viewBox="0 0 86 10" aria-hidden="true" focusable="false">
      <path
        d="M3 6 C 22 2, 58 9, 83 4"
        fill="none"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SectionHeading({
  children,
  tone = "green",
  center = false,
  light = false,
  as: Tag = "h2",
  className = "",
}: {
  children: ReactNode;
  tone?: "green" | "turquoise";
  center?: boolean;
  light?: boolean;
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={center ? "amb-center" : ""}>
      <Tag
        className={`amb-title amb-section-title${light ? " amb-title--light" : ""}${className ? ` ${className}` : ""}`}
      >
        {children}
      </Tag>
      <TitleStroke tone={tone} />
    </div>
  );
}

export function PageSelector({
  locale,
  current,
}: {
  locale: AmbientaliaLocale;
  current: "ansenuza" | "salineLakes";
}) {
  const paths = AMBIENTALIA_PATHS[locale];
  const labels =
    locale === "es"
      ? { ansenuza: "Ansenuza", salineLakes: "Lagos salados" }
      : { ansenuza: "Ansenuza", salineLakes: "Saline Lakes" };

  return (
    <nav
      className="amb-selector"
      aria-label={
        locale === "es"
          ? "Páginas de Experiencia Ambientalia"
          : "Experiencia Ambientalia pages"
      }
    >
      {current === "ansenuza" ? (
        <span className="is-active" aria-current="page">
          {labels.ansenuza}
        </span>
      ) : (
        <Link href={paths.ansenuza}>{labels.ansenuza}</Link>
      )}
      {current === "salineLakes" ? (
        <span className="is-active" aria-current="page">
          {labels.salineLakes}
        </span>
      ) : (
        <Link href={paths.salineLakes}>{labels.salineLakes}</Link>
      )}
    </nav>
  );
}

export function Organizers({ locale }: { locale: AmbientaliaLocale }) {
  const label = locale === "es" ? "Organizan" : "Organized by";
  const network = locale === "es" ? "RHRAP" : "WHSRN";

  return (
    <div className="amb-organizers">
      <p className="amb-organizers-label">{label}</p>
      <div className="amb-organizers-logos">
        <Link
          href="/"
          className="amb-organizer-link"
          aria-label="Fundación Líderes de Ansenuza"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ambientalia/organizadores/logo-fla-trimmed.png"
            alt="Fundación Líderes de Ansenuza"
            width={452}
            height={300}
          />
        </Link>
        <a
          href="https://manomet.org"
          target="_blank"
          rel="noopener noreferrer"
          className="amb-organizer-link"
          aria-label="Manomet Conservation Sciences"
        >
          <span className="amb-wordmark amb-wordmark--manomet" aria-hidden="true">
            Manomet Conservation Sciences
          </span>
        </a>
        <a
          href="https://whsrn.org"
          target="_blank"
          rel="noopener noreferrer"
          className="amb-organizer-link"
          aria-label={network}
        >
          <span className="amb-wordmark amb-wordmark--network" aria-hidden="true">
            {network}
          </span>
        </a>
      </div>
    </div>
  );
}

export function PhotoPlaceholder({
  label,
  cover = false,
}: {
  label: string;
  cover?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`amb-placeholder${cover ? " amb-placeholder--cover" : ""}`}
    >
      <svg viewBox="0 0 64 52" aria-hidden="true" focusable="false">
        <rect
          x="6"
          y="8"
          width="52"
          height="38"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle cx="20" cy="21" r="5" fill="none" stroke="currentColor" strokeWidth="3" />
        <path
          d="M10 40 L25 26 L36 36 L44 29 L55 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function AmbientaliaMedia({
  src,
  alt,
  cover = false,
  priority = false,
}: {
  src?: string;
  alt: string;
  cover?: boolean;
  priority?: boolean;
}) {
  if (!src) {
    return <PhotoPlaceholder label={alt} cover={cover} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={cover ? "100vw" : "(max-width: 768px) 80vw, 360px"}
      priority={priority}
      className="object-cover"
    />
  );
}

export function Polaroid({
  src,
  alt,
  caption,
  tapeColor = "#add07e",
  tilt = -1.5,
}: {
  src?: string;
  alt: string;
  caption?: string;
  tapeColor?: string;
  tilt?: number;
}) {
  const style = { "--amb-tilt": `${tilt}deg` } as CSSProperties;

  return (
    <figure className="amb-polaroid" style={style}>
      <span className="amb-tape" aria-hidden="true" style={{ backgroundColor: tapeColor }} />
      <div className="amb-polaroid-media">
        <AmbientaliaMedia src={src} alt={alt} />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function StarIcon({ size = 72 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M32 5.5 L39.9 23.3 L59.2 25.5 L44.8 38.4 L48.9 57.4 L32 47.6 L15.1 57.4 L19.2 38.4 L4.8 25.5 L24.1 23.3 Z"
        fill="none"
        stroke="#006a57"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d={direction === "left" ? "M12.5 4 L6.5 10 L12.5 16" : "M7.5 4 L13.5 10 L7.5 16"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function renderWithEmail(text: string) {
  const parts = text.split(MARINA_EMAIL);
  if (parts.length === 1) return text;

  return parts.map((part, index) => (
    <Fragment key={index}>
      {part}
      {index < parts.length - 1 ? (
        <a href={`mailto:${MARINA_EMAIL}`} className="amb-link">
          {MARINA_EMAIL}
        </a>
      ) : null}
    </Fragment>
  ));
}

export function SupportSection({
  copy,
  tone,
}: {
  copy: AnsenuzaCopy["support"];
  tone: "green" | "turquoise";
}) {
  const mailto = `mailto:${MARINA_EMAIL}?subject=${encodeURIComponent(copy.contactSubject)}`;

  return (
    <section className="amb-support amb-center">
      <div className="amb-container">
        <SectionHeading center tone={tone}>
          {copy.title}
        </SectionHeading>
        <div className="mx-auto mt-6 max-w-[62ch]">
          <p className="amb-prose">{copy.text}</p>
        </div>
        <div className="amb-support-actions">
          <Link href="/donar" className="amb-btn amb-btn-primary">
            {copy.donate}
          </Link>
          <a href={mailto} className="amb-btn amb-btn-secondary">
            {copy.contact}
          </a>
        </div>
        <p className="amb-support-below">{renderWithEmail(copy.below)}</p>
      </div>
    </section>
  );
}
