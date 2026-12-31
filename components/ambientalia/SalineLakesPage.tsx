"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AMBIENTALIA_PATHS,
  SALINE_LAKES_COPY,
  type AmbientaliaLocale,
} from "@/lib/data/ambientalia-content";
import type { AmbientaliaArtVariant } from "./AmbientaliaArt";
import LakesExplorer from "./LakesExplorer";
import ManualCarousel from "./ManualCarousel";
import {
  AmbientaliaMedia,
  CrossCardDeco,
  Organizers,
  PageSelector,
  Polaroid,
  SectionHeading,
  SupportSection,
} from "./shared";
import { useRouteLocale } from "./useRouteLocale";
import "./ambientalia.css";

const PHOTO_TAPE = ["#add07e", "#7cc7ce", "#ffcc26", "#8fd3d8", "#add07e"];
const PHOTO_TILT = [-1.6, 1.3, -1.1, 1.5, -1.4];
const BLOCK_TAPE = ["#7cc7ce", "#add07e"];
const BLOCK_TILT = [-1.4, 1.4];
const PHOTO_ART: AmbientaliaArtVariant[] = [
  "birdwatch",
  "lake-mono-lake",
  "community-ansenuza",
  "community-mono",
  "forest-walk",
];
const BLOCK_ART: AmbientaliaArtVariant[] = ["community-pozuelos", "boat-mar-chiquita"];

export default function SalineLakesPage({ locale }: { locale: AmbientaliaLocale }) {
  useRouteLocale(locale);

  const copy = SALINE_LAKES_COPY[locale];
  const paths = AMBIENTALIA_PATHS[locale];

  return (
    <main className="amb-experience" style={{ paddingTop: 129 }}>
      {/* L1 + L2 — Portada */}
      <section>
        <div className="amb-cover-media">
          <AmbientaliaMedia alt={copy.coverCaption} cover priority art="cover-lakes" />
        </div>
        <div className="amb-container">
          <p className="amb-cover-caption">{copy.coverCaption}</p>

          <PageSelector locale={locale} current="salineLakes" />

          <header className="pb-10 pt-6 md:pb-12 md:pt-10">
            <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-14">
              <div>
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
              </div>
              <div>
                <p className="amb-display amb-lead">{copy.network.lead}</p>
                <div className="mt-4">
                  <p className="amb-prose">{copy.network.text}</p>
                </div>
              </div>
            </div>

            <Organizers locale={locale} />
          </header>
        </div>
      </section>

      {/* L3 — El falaropo y los lagos salados */}
      <section style={{ backgroundColor: "var(--amb-green)" }}>
        <div className="amb-container grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <SectionHeading tone="turquoise" light>
              {copy.phalarope.title}
            </SectionHeading>
            <div className="mt-7">
              {copy.phalarope.paragraphs.map((paragraph) => (
                <p key={paragraph} className="amb-prose" style={{ color: "#fff" }}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-6">
              <p
                className="amb-display"
                style={{ fontSize: 23, lineHeight: 1.2, color: "#ffcc26", margin: 0 }}
              >
                {copy.phalarope.closing}
              </p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[520px]">
            <Polaroid
              alt={copy.phalarope.caption}
              caption={copy.phalarope.caption}
              tapeColor="#ffcc26"
              tilt={1.5}
              art="phalarope"
            />
          </div>
        </div>
      </section>

      {/* L4 — Mapa de los seis lagos */}
      <section>
        <div className="amb-container py-16 md:py-24">
          <SectionHeading tone="turquoise">{copy.lakes.title}</SectionHeading>
          <div className="mt-6">
            <p className="amb-prose">{copy.lakes.text}</p>
          </div>
          <div className="mt-8">
            <LakesExplorer locale={locale} copy={copy.lakes} />
          </div>
        </div>
      </section>

      {/* L5 — Lo que hacen en conjunto */}
      <section>
        <div className="amb-container pt-4 pb-12 md:pt-8 md:pb-16">
          <SectionHeading tone="turquoise">{copy.together.title}</SectionHeading>

          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-12">
            {copy.together.blocks.map((block, index) => (
              <div key={block.title}>
                <div className="mx-auto w-full max-w-[520px] md:mx-0">
                  <Polaroid
                    alt={block.caption}
                    caption={block.caption}
                    tapeColor={BLOCK_TAPE[index % BLOCK_TAPE.length]}
                    tilt={BLOCK_TILT[index % BLOCK_TILT.length]}
                    art={BLOCK_ART[index % BLOCK_ART.length]}
                  />
                </div>
                <div className="mt-8">
                  <h3 className="amb-title amb-block-title">{block.title}</h3>
                </div>
                <div className="mt-4">
                  <p className="amb-prose">{block.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* L5.8 — Frase */}
      <section className="amb-quote-band amb-center">
        <div className="amb-container">
          <blockquote className="m-0">
            <p className="amb-quote">{copy.together.quote}</p>
          </blockquote>
          <p className="amb-quote-by">{copy.together.quoteBy}</p>
        </div>
      </section>

      {/* L6 — La red en fotos */}
      <section>
        <div className="amb-container py-16 md:py-24">
          <ManualCarousel
            previousLabel={copy.carousel.previous}
            nextLabel={copy.carousel.next}
            regionLabel={copy.networkPhotos.title}
            header={<SectionHeading tone="turquoise">{copy.networkPhotos.title}</SectionHeading>}
          >
            {copy.networkPhotos.captions.map((caption, index) => (
              <Polaroid
                key={caption}
                alt={caption}
                caption={caption}
                tapeColor={PHOTO_TAPE[index % PHOTO_TAPE.length]}
                tilt={PHOTO_TILT[index % PHOTO_TILT.length]}
                art={PHOTO_ART[index % PHOTO_ART.length]}
              />
            ))}
          </ManualCarousel>
        </div>
      </section>

      {/* L7 — Enlace a Ansenuza */}
      <section>
        <div className="amb-container pb-12 md:pb-16">
          <div className="amb-cross-card flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <CrossCardDeco />
            <div className="max-w-[62ch]">
              <SectionHeading tone="turquoise">{copy.whereItBegan.title}</SectionHeading>
              <div className="mt-5">
                <p className="amb-prose">{copy.whereItBegan.text}</p>
              </div>
            </div>
            <div className="shrink-0">
              <Link href={paths.ansenuza} className="amb-btn amb-btn-primary">
                {copy.whereItBegan.button}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* L8 — Donar y contacto */}
      <SupportSection copy={copy.support} tone="turquoise" />
    </main>
  );
}
