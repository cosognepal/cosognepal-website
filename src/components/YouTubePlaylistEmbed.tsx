"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

type PlaylistVideo = {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
};

type YouTubePlaylistEmbedProps = {
  playlistId: string;
  title: string;
  className?: string;
};

export default function YouTubePlaylistEmbed({
  playlistId,
  title,
  className,
}: YouTubePlaylistEmbedProps) {
  const [videos, setVideos] = useState<PlaylistVideo[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/youtube-playlist?playlistId=${playlistId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.videos?.length) setVideos(data.videos);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [playlistId]);

  const activeVideo = videos[activeIndex];
  const embedSrc = activeVideo
    ? `https://www.youtube.com/embed/${activeVideo.id}?rel=0&list=${playlistId}`
    : `https://www.youtube.com/embed/videoseries?list=${playlistId}`;

  return (
    <section className={className}>
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <h2 className="font-display font-semibold text-xl text-ink tracking-[-0.015em]">
          {title}
        </h2>
        <a
          href={`https://www.youtube.com/playlist?list=${playlistId}`}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-muted hover:text-accent transition-colors"
        >
          Watch on YouTube
        </a>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4">
        {/* Player — takes all remaining space */}
        <div className="relative aspect-video overflow-hidden rounded-lg border border-rule bg-black">
          <iframe
            src={embedSrc}
            title={activeVideo?.title ?? title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>

        {/* Sidebar — fixed 280px on desktop */}
        {videos.length > 0 && (
          <div className="max-h-[420px] overflow-y-auto rounded-lg border border-rule bg-paper">
            <ul>
              {videos.map((video, i) => (
                <li key={video.id} className="border-b border-rule/50 last:border-b-0 py-1">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`w-full text-left flex gap-3 p-2.5 transition-colors ${
                      i === activeIndex
                        ? "bg-brand/5"
                        : "hover:bg-paper"
                    }`}
                  >
                    <div className="relative w-24 shrink-0 aspect-video rounded overflow-hidden bg-rule">
                      {video.thumbnail && (
                        <Image
                          src={video.thumbnail}
                          alt=""
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      )}
                      {i === activeIndex && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <div className="w-3 h-3 border-l-[6px] border-l-white border-y-[4px] border-y-transparent border-r-0" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 py-0.5">
                      <p
                        className={`text-[13px] leading-snug line-clamp-2 ${
                          i === activeIndex
                            ? "font-semibold text-near-black"
                            : "text-ink-muted"
                        }`}
                      >
                        {video.title}
                      </p>
                      {video.duration && (
                        <span className="text-[11px] text-muted mt-1 block">
                          {video.duration}
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {loading && videos.length === 0 && (
        <p className="text-sm text-muted mt-3">Loading playlist...</p>
      )}
    </section>
  );
}
