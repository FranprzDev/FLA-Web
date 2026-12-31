"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import {
  AMBIENTALIA_PATHS,
  ANSENUZA_COPY,
  INSCRIPTION_2027_URL,
  INSCRIPTION_STATUS,
  INSTAGRAM_URL,
  type AmbientaliaLocale,
  type AnsenuzaCopy,
} from "@/lib/data/ambientalia-content";
import {
  AMBIENTALIA_PROJECTS,
  PHOTO_PENDING,
  type AmbientaliaProjectType,
} from "@/lib/data/ambientalia-projects";
import AmbientaliaArt, { type AmbientaliaArtVariant } from "./AmbientaliaArt";
import ManualCarousel from "./ManualCarousel";
import TownsExplorer from "./TownsExplorer";
import {
  AmbientaliaMedia,
  CrossCardDeco,
  Organizers,
  PageSelector,
  Polaroid,
  SectionHeading,
  StarIcon,
  SupportSection,
  renderWithEmail,
} from "./shared";
import { useRouteLocale } from "./useRouteLocale";
import "./ambientalia.css";

type ProjectFilter = "all" | AmbientaliaProjectType;

const TYPE_COLORS: Record<AmbientaliaProjectType, string> = {
  conservacion: "#add07e",
  investigacion: "#8fd3d8",
  emprendimiento: "#ffcc26",
};

const ACTIVITY_TAPE = ["#add07e", "#7cc7ce", "#ffcc26", "#8fd3d8", "#add07e", "#7cc7ce", "#ffcc26"];
const ACTIVITY_TILT = [-1.6, 1.2, -1.0, 1.5, -1.3, 1.1, -1.4];
const STAT_ACCENTS = ["#006a57", "#44adb7", "#ffcc26"];

// Ilustraciones de marca para los cuatro proyectos cuya foto todavía no está en el repo.
const PROJECT_ART: Record<string, AmbientaliaArtVariant> = {
  "Huellas del Ñandú": "project-huellas",
  "El último eslabón": "project-eslabon",
  "Sabores de Ansenuza": "project-sabores",
  ICARA: "project-icara",
};

function InscriptionNotice({
  locale,
  copy,
}: {
  locale: AmbientaliaLocale;
  copy: AnsenuzaCopy;
}) {
  if (INSCRIPTION_STATUS === "before") {
    return (
      <p
        className="amb-display"
        style={{ fontSize: 20, lineHeight: 1.25, color: "var(--amb-green)", margin: 0 }}
      >
        {copy.inscription.before}
      </p>
    );
  }

  if (INSCRIPTION_STATUS === "open") {
    const href = INSCRIPTION_2027_URL || INSTAGRAM_URL;
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="amb-btn amb-btn-primary"
      >
        {copy.inscription.open}
      </a>
    );
  }

  return (
    <p
      className="amb-display"
      style={{ fontSize: 20, lineHeight: 1.3, color: "var(--amb-green)", margin: 0 }}
    >
      {copy.inscription.closedPrefix}
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="amb-link"
        style={{ color: "inherit" }}
      >
        {copy.inscription.closedLink}
      </a>
      {copy.inscription.closedSuffix}
    </p>
  );
}

function ProjectFilters({
  locale,
  copy,
  filter,
  onChange,
}: {
  locale: AmbientaliaLocale;
  copy: AnsenuzaCopy["projects"];
  filter: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
}) {
  const options: { value: ProjectFilter; label: string }[] = [
    { value: "all", label: copy.filters.all },
    { value: "conservacion", label: copy.filters.conservacion },
    { value: "investigacion", label: copy.filters.investigacion },
    { value: "emprendimiento", label: copy.filters.emprendimiento },
  ];

  return (
    <div
      className="amb-filters"
      role="group"
      aria-label={locale === "es" ? "Filtrar proyectos por tipo" : "Filter projects by type"}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="amb-filter-btn"
          aria-pressed={filter === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function AnsenuzaPage({ locale }: { locale: AmbientaliaLocale }) {
  useRouteLocale(locale);

  const copy = ANSENUZA_COPY[locale];
  const paths = AMBIENTALIA_PATHS[locale];
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const projects = useMemo(() => {
    return AMBIENTALIA_PROJECTS.filter((project) => project.publish)
      .slice()
      .sort((a, b) => b.year - a.year)
      .filter((project) => filter === "all" || project.type === filter);
  }, [filter]);

  return (
    <main className="amb-experience" style={{ paddingTop: 129 }}>
      {/* A1 — Portada */}
      <section>
        <div className="amb-cover-media">
          <AmbientaliaMedia alt={copy.coverCaption} cover priority art="cover-ansenuza" />
        </div>
        <div className="amb-container">
          <p className="amb-cover-caption">{copy.coverCaption}</p>

          <PageSelector locale={locale} current="ansenuza" />

          <header className="pb-10 pt-6 md:pb-16 md:pt-10">
            {/* A1.3 + A1.4 — Único H1 */}
            <h1 className="amb-h1">
              <Image
                src="/images/Logos/Experiencia_Ambientalia.webp"
                alt="Experiencia Ambientalia"
                width={800}
                height={495}
                priority
                className="amb-hero-logo"
              />
              <span className="amb-title amb-cover-title">{copy.pageTitle}</span>
            </h1>

            <div className="mt-6">
              <p className="amb-display amb-lead">{copy.lead}</p>
            </div>

            <div className="mt-6">
              <InscriptionNotice locale={locale} copy={copy} />
            </div>

            <div className="mt-7">
              <a href="#proyectos" className="amb-btn amb-btn-primary">
                {copy.viewProjects}
              </a>
            </div>

            <Organizers locale={locale} />
          </header>
        </div>
      </section>

      {/* A2 — La laguna Mar Chiquita */}
      <section style={{ backgroundColor: "var(--amb-green-paler)" }}>
        <div className="amb-container grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div className="mx-auto w-full max-w-[520px]">
            <Polaroid
              alt={copy.lagoon.caption}
              caption={copy.lagoon.caption}
              tapeColor="#add07e"
              tilt={-1.6}
              art="flamingo"
            />
          </div>
          <div>
            <SectionHeading tone="turquoise">{copy.lagoon.title}</SectionHeading>
            <div className="mt-7">
              {copy.lagoon.paragraphs.map((paragraph) => (
                <p key={paragraph} className="amb-prose">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* A3 — Qué es el programa */}
      <section>
        <div className="amb-container py-16 md:py-24">
          <SectionHeading tone="green">{copy.about.title}</SectionHeading>
          <div className="mt-7 max-w-[70ch]">
            {copy.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="amb-prose">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
            {copy.about.stats.map((stat, index) => (
              <div
                key={stat.label}
                className="amb-stat"
                style={
                  {
                    "--amb-stat-accent": STAT_ACCENTS[index % STAT_ACCENTS.length],
                  } as CSSProperties
                }
              >
                <p className="amb-stat-value">{stat.value}</p>
                <p className="amb-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A4 — Las actividades */}
      <section>
        <div className="amb-container pb-16 pt-4 md:pb-24 md:pt-6">
          <ManualCarousel
            previousLabel={copy.carousel.previous}
            nextLabel={copy.carousel.next}
            regionLabel={copy.activities.title}
            header={<SectionHeading tone="green">{copy.activities.title}</SectionHeading>}
          >
            {copy.activities.items.map((activity, index) => {
              const accent = ACTIVITY_TAPE[index % ACTIVITY_TAPE.length];
              const cardStyle = {
                "--amb-tilt": `${ACTIVITY_TILT[index % ACTIVITY_TILT.length]}deg`,
                "--amb-card-accent": accent,
              } as CSSProperties;
              return (
                <article key={activity.title} className="amb-activity-card" style={cardStyle}>
                  <span
                    className="amb-tape"
                    aria-hidden="true"
                    style={{ backgroundColor: accent }}
                  />
                  <h3 className="amb-activity-title">{activity.title}</h3>
                  <p className="amb-activity-body">
                    {activity.em ? (
                      <>
                        {activity.em.before}
                        <em>{activity.em.word}</em>
                        {activity.em.after}
                      </>
                    ) : (
                      activity.body
                    )}
                  </p>
                </article>
              );
            })}
          </ManualCarousel>
        </div>
      </section>

      {/* A5 — Mapa de las localidades */}
      <section>
        <div className="amb-container pb-16 md:pb-24">
          <SectionHeading tone="green">{copy.towns.title}</SectionHeading>
          <div className="mt-6">
            <p className="amb-prose">{copy.towns.text}</p>
          </div>
          <div className="mt-8">
            <TownsExplorer
              locale={locale}
              labels={{
                viewAll: copy.towns.viewAll,
                zoomIn: copy.towns.zoomIn,
                zoomOut: copy.towns.zoomOut,
              }}
            />
          </div>
        </div>
      </section>

      {/* A6 — Proyectos */}
      <section
        id="proyectos"
        style={{ backgroundColor: "var(--amb-green)", scrollMarginTop: 129 }}
      >
        <div className="amb-container py-16 md:py-24">
          <SectionHeading tone="green" light>
            {copy.projects.title}
          </SectionHeading>
          <div className="mt-6 max-w-[70ch]">
            <p className="amb-prose" style={{ color: "#fff" }}>
              {copy.projects.text}
            </p>
          </div>

          <div className="mt-8">
            <ManualCarousel
              dark
              resetKey={filter}
              previousLabel={copy.carousel.previous}
              nextLabel={copy.carousel.next}
              regionLabel={copy.projects.title}
              header={
                <ProjectFilters
                  locale={locale}
                  copy={copy.projects}
                  filter={filter}
                  onChange={setFilter}
                />
              }
            >
              {projects.map((project) => {
                const typeColor = TYPE_COLORS[project.type];
                const alt =
                  locale === "en"
                    ? (project.photoAltEn ?? project.name)
                    : (project.photoAltEs ?? project.name);
                const meta = [String(project.year), project.location].filter(Boolean).join(" · ");
                const hasRealPhoto = Boolean(
                  project.photoUrl && project.photoUrl !== PHOTO_PENDING,
                );
                const artVariant = PROJECT_ART[project.name];
                const showStar = !hasRealPhoto && !artVariant;
                return (
                  <article key={project.name} className="amb-project-card">
                    <div
                      className={`amb-project-media${showStar ? " amb-project-star" : ""}`}
                      style={showStar ? { backgroundColor: typeColor } : undefined}
                    >
                      {hasRealPhoto ? (
                        <AmbientaliaMedia src={project.photoUrl} alt={alt} />
                      ) : null}
                      {!hasRealPhoto && artVariant ? (
                        <AmbientaliaArt variant={artVariant} label={alt} />
                      ) : null}
                      {showStar ? <StarIcon /> : null}
                    </div>
                    <div className="amb-project-body">
                      <span className="amb-tag" style={{ backgroundColor: typeColor }}>
                        {copy.projects.typeLabels[project.type]}
                      </span>
                      <h3 className="amb-title amb-project-name">{project.name}</h3>
                      <p className="amb-project-meta">{meta}</p>
                      <p className="amb-project-desc">
                        {locale === "en" ? project.descriptionEn : project.descriptionEs}
                      </p>
                    </div>
                  </article>
                );
              })}
            </ManualCarousel>
          </div>
        </div>
      </section>

      {/* A7 — Participación */}
      <section>
        <div className="amb-container py-16 md:py-24">
          <SectionHeading tone="green">{copy.participation.title}</SectionHeading>
          <div className="mt-6">
            <p className="amb-prose">{copy.participation.lead}</p>
          </div>

          <div className="amb-faq">
            {copy.participation.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              const panelId = `amb-ansenuza-faq-panel-${index}`;
              const buttonId = `amb-ansenuza-faq-button-${index}`;
              return (
                <div key={faq.question} className="amb-faq-item">
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      className="amb-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{faq.question}</span>
                      <span className="amb-faq-icon" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </h3>
                  {isOpen ? (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="amb-faq-panel"
                    >
                      <p className="amb-prose">{renderWithEmail(faq.answer)}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* A8 — Enlace a Lagos salados */}
      <section>
        <div className="amb-container pb-12 md:pb-16">
          <div className="amb-cross-card flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <CrossCardDeco />
            <div className="max-w-[62ch]">
              <SectionHeading tone="green">{copy.otherLakes.title}</SectionHeading>
              <div className="mt-5">
                <p className="amb-prose">{copy.otherLakes.text}</p>
              </div>
            </div>
            <div className="shrink-0">
              <Link href={paths.salineLakes} className="amb-btn amb-btn-primary">
                {copy.otherLakes.button}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* A9 — Donar y contacto */}
      <SupportSection copy={copy.support} tone="green" />
    </main>
  );
}
