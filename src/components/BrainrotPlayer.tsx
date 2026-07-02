import { embedUrl } from '../lib/brainrotVideos'

interface BrainrotPlayerProps {
  /** YouTube video id to play. */
  videoId: string
}

/**
 * Vertical (9:16) brainrot short shown while High-level thinking runs.
 *
 * Plays with sound by default. Note: browsers only *guarantee* autoplay when
 * muted — unmuted autoplay depends on the site's media-engagement history, so
 * on a cold first load a strict browser (Chrome) may start it paused. After a
 * few sessions Chrome's Media Engagement Index lets it play with sound freely.
 */
export function BrainrotPlayer({ videoId }: BrainrotPlayerProps) {
  return (
    <div className="brainrot">
      <div className="brainrot-frame">
        <iframe
          src={embedUrl(videoId, { muted: false })}
          title="Loading enrichment"
          allow="autoplay; encrypted-media"
          frameBorder={0}
          allowFullScreen
        />
      </div>
      <div className="brainrot-caption">
        Enriching your dopamine while the model reasons…
      </div>
    </div>
  )
}
