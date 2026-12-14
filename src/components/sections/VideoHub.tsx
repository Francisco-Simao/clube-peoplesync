"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Play, X } from "lucide-react";
import { videos, videoCategories } from "@/lib/videos";
import { Reveal } from "@/components/ui/Reveal";

export function VideoHub() {
  const [active, setActive] = useState<string>("Todos");
  const [current, setCurrent] = useState<{ id: string; title: string } | null>(null);

  const filtered = useMemo(
    () => (active === "Todos" ? videos : videos.filter((v) => v.category === active)),
    [active]
  );

  return (
    <section className="videos-section section-pad" id="videos">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div className="section-head-left">
              <p className="eyebrow">Central de vídeos</p>
              <h2 className="section-title">
                Aprenda com quem <span className="serif-accent">entende de gestão.</span>
              </h2>
              <p className="section-lead">
                Uma seleção de vídeos para ampliar seus conhecimentos e transformar sua gestão de pessoas.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="video-filters" aria-label="Filtrar vídeos por categoria">
            {videoCategories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${active === cat ? "active" : ""}`}
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="videos-grid">
          {filtered.map((video, i) => (
            <Reveal key={video.id} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <button
                className="video-card"
                onClick={() => setCurrent({ id: video.id, title: video.title })}
                aria-label={`Assistir: ${video.title}`}
              >
                <div className="video-thumb">
                  <Image
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt={`Miniatura do vídeo: ${video.title}`}
                    fill
                    sizes="(max-width: 680px) 100vw, (max-width: 980px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="video-play">
                    <span><Play size={22} fill="currentColor" strokeWidth={0} /></span>
                  </div>
                  <span className="video-duration">{video.duration}</span>
                </div>
                <div className="video-card-body">
                  <span className="cat">{video.category}</span>
                  <h3>{video.title}</h3>
                  <p className="channel">{video.channel}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {current && (
        <div className="video-modal open" role="dialog" aria-modal="true" aria-label={current.title}>
          <div className="video-modal-inner">
            <div className="video-modal-header">
              <h3>{current.title}</h3>
              <button className="video-modal-close" onClick={() => setCurrent(null)} aria-label="Fechar vídeo">
                <X size={20} />
              </button>
            </div>
            <div className="video-embed">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0&modestbranding=1`}
                title={current.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
          <button
            aria-label="Fechar"
            onClick={() => setCurrent(null)}
            style={{ position: "absolute", inset: 0, zIndex: -1, cursor: "default" }}
          />
        </div>
      )}
    </section>
  );
}
