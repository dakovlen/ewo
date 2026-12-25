'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { extractYouTubeId } from '@/lib/youtubeId'
import styles from './YouTubeEmbed.module.css'

type YouTubeEmbedProps = {
  url: string
  title?: string
  className?: string
}

export function YouTubeEmbed({ url, title, className }: YouTubeEmbedProps) {
  const id = useMemo(() => extractYouTubeId(url), [url])
  const [isPlaying, setPlaying] = useState(false)

  if (!id) {
    return <p className={styles.error}>Invalid YouTube URL or ID</p>
  }

  const videoTitle = title?.trim() || undefined
  const embedUrl = `https://www.youtube-nocookie.com/embed/${id}`
  // hqdefault існує для будь-якого відео; maxresdefault часто дає 404
  const thumb = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

  return (
    <figure className={[styles.figure, className].filter(Boolean).join(' ')}>
      <div className={styles.frame}>
        {isPlaying ? (
          <iframe
            src={`${embedUrl}?autoplay=1`}
            title={videoTitle || 'YouTube video'}
            className={styles.iframe}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className={styles.playButton}
            aria-label={videoTitle ? `Play video: ${videoTitle}` : 'Play YouTube video'}
          >
            <Image
              src={thumb}
              alt=""
              fill
              sizes="(min-width: 1024px) 760px, 100vw"
              className={styles.thumb}
            />
            <div aria-hidden="true" className={styles.playCircle}>
              <svg className={styles.playIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        )}
      </div>
    </figure>
  )
}
