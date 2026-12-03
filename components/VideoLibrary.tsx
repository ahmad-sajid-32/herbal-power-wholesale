"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock, Play, Video, X } from "lucide-react";
import type { VideoItem } from "@/lib/catalog/types";
import copy from "@/data/videos.json";
import Reveal from "./Reveal";

const ALL = "all";

/**
 * Video Library (Prototype B): a uniform card grid with a popup player.
 * Playback state is honest and data-driven — a video only becomes playable
 * when the adapter supplies a `youtubeId` (its thumbnail then comes from
 * YouTube itself); without one the card shows its cover image with a gold
 * "Coming Soon" chip and is not clickable. The duration chip renders only
 * when the data carries a duration. The player iframe mounts only while
 * the modal is open, so nothing loads from YouTube before a click.
 */
export default function VideoLibrary({ videos, heroImage }: { videos: VideoItem[]; heroImage?: string }) {
  const [category, setCategory] = useState<string>(ALL);
  const [selected, setSelected] = useState<VideoItem | null>(null);

  const categories = useMemo(
    () => [...new Set(videos.map((v) => v.category).filter((c): c is string => Boolean(c)))],
    [videos],
  );
  const showFilters = categories.length > 1;

  const filtered = useMemo(
    () => (category === ALL ? videos : videos.filter((v) => v.category === category)),
    [videos, category],
  );

  // Modal behaviour: Escape closes, page scroll is locked while open.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  return (
    <div>
      {/* Banner */}
      <section className="page-hero relative overflow-hidden">
        {heroImage && (
          <div aria-hidden="true" className="img-fade-left pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] sm:block lg:w-[42%]">
            <img src={heroImage} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-primary/20" />
          </div>
        )}
        <div className="relative w-full px-4 py-10 sm:px-6 sm:py-12 lg:px-10 2xl:px-16">
          <Reveal>
            <h1 className="font-serif text-4xl font-bold text-cream sm:text-5xl">{copy.title}</h1>
            <div aria-hidden="true" className="mt-4 h-[3px] w-44 rounded-full bg-accent" />
            <p className="mt-4 max-w-2xl font-medium text-cream/85">{copy.subtitle}</p>
          </Reveal>
        </div>
      </section>

      <section className="w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-10 2xl:px-16">
        {/* Toolbar: count + category pills (only when there is a real choice) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-sm font-semibold text-muted">
            {filtered.length} {filtered.length === 1 ? copy.countLabel.one : copy.countLabel.other}
          </p>
          {showFilters && (
            <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap gap-2">
              {[ALL, ...categories].map((c) => {
                const active = c === category;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-2 text-sm font-medium transition duration-300 ${
                      active
                        ? "border-primary bg-primary text-surface shadow-sm"
                        : "border-border bg-surface text-foreground/80 hover:border-primary hover:text-primary-dark"
                    }`}
                  >
                    {c === ALL ? copy.allLabel : c}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-3xl border border-border bg-surface px-6 py-14 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft">
              <Video className="h-7 w-7 text-primary" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-serif text-2xl font-bold text-primary-dark">{copy.emptyHeading}</h2>
            <p className="mt-2 max-w-md font-medium text-muted">{copy.emptyText}</p>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((v, i) => (
              <Reveal key={v.slug} delay={(i % 3) * 90} className="h-full">
                <VideoCard video={v} onPlay={setSelected} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Popup player — mounted only while a video is selected */}
      {selected?.youtubeId && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-primary-dark/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="overflow-hidden rounded-2xl bg-black shadow-2xl">
              <iframe
                className="aspect-video w-full"
                src={`https://www.youtube-nocookie.com/embed/${selected.youtubeId}?autoplay=1&rel=0`}
                title={selected.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <h2 className="font-serif text-xl font-bold text-cream sm:text-2xl">{selected.title}</h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={copy.closeLabel}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface/10 text-cream transition hover:bg-surface/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function VideoCard({
  video,
  onPlay,
}: {
  video: VideoItem;
  onPlay: (v: VideoItem) => void;
}) {
  const playable = Boolean(video.youtubeId);
  const thumbSrc = video.youtubeId
    ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
    : video.thumbnail;

  const inner = (
    <>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-primary-soft">
        {thumbSrc ? (
          <img
            src={thumbSrc}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center">
            <Video className="h-10 w-10 text-primary/50" aria-hidden="true" />
          </span>
        )}
        {playable ? (
          <>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-dark/55 backdrop-blur-[2px] transition duration-300 group-hover:scale-105 group-hover:bg-primary-dark/75">
                <Play className="ml-0.5 h-6 w-6 fill-cream text-cream" aria-hidden="true" />
              </span>
            </span>
            {video.duration && (
              <span className="absolute bottom-2 right-2 rounded-md bg-primary-dark/85 px-1.5 py-0.5 text-xs font-semibold text-cream">
                {video.duration}
              </span>
            )}
          </>
        ) : (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-primary-dark shadow-sm">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.comingSoonLabel}
          </span>
        )}
      </div>
      <div className="px-2 pb-2 pt-3 text-left">
        <h3 className="text-lg font-semibold leading-snug text-foreground">{video.title}</h3>
        {video.category && <p className="mt-1 text-sm font-medium text-muted">{video.category}</p>}
      </div>
    </>
  );

  const shell =
    "h-full rounded-3xl border border-border bg-surface p-3 shadow-sm transition duration-300";

  return playable ? (
    <button
      type="button"
      onClick={() => onPlay(video)}
      aria-label={`${copy.playLabel}: ${video.title}`}
      className={`group block w-full text-left hover:shadow-md ${shell}`}
    >
      {inner}
    </button>
  ) : (
    <article className={shell}>{inner}</article>
  );
}
