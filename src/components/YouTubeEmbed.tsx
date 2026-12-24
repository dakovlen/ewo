'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { extractYouTubeId } from '@/lib/youtubeId'

type YouTubeEmbedProps = {
  url: string
  title?: string
  className?: string
}

export function YouTubeEmbed({ url, title, className }: YouTubeEmbedProps) {
  const id = useMemo(() => extractYouTubeId(url), [url])
  const [isPlaying, setPlaying] = useState(false)

  if (!id) {
    return <p className="text-red-600">Invalid YouTube URL or ID</p>
  }

  const videoTitle = title?.trim() || undefined
  const embedUrl = `https://www.youtube-nocookie.com/embed/${id}`
  // hqdefault існує для будь-якого відео; maxresdefault часто дає 404
  const thumb = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

  return (
    <figure className={['not-prose w-full', className].filter(Boolean).join(' ')}>
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg border border-gray-200">
        {isPlaying ? (
          <iframe
            src={`${embedUrl}?autoplay=1`}
            title={videoTitle || 'YouTube video'}
            className="absolute inset-0 w-full h-full rounded-2xl"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/30 hover:bg-black/40 transition cursor-pointer"
            aria-label={videoTitle ? `Play video: ${videoTitle}` : 'Play YouTube video'}
          >
            <Image
              src={thumb}
              alt=""
              fill
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-cover brightness-95 transition"
            />
            <div aria-hidden="true" className="absolute flex items-center justify-center w-16 h-16 bg-white/80 backdrop-blur-md rounded-full shadow-md hover:scale-105 transition">
              <svg className="w-8 h-8 text-teal-700" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        )}
      </div>
    </figure>
  )
}
