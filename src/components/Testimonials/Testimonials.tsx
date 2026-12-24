import styles from "./Testimonials.module.css";

type Testimonial = {
  id: string;       // YouTube comment ID
  videoId: string;
  quote: string;
  handle: string;   // exactly as shown on YouTube
};

const testimonials: Testimonial[] = [
  {
    id: "Ugy32VuNftInTQI_wBJ4AaABAg",
    videoId: "fLxxo6vFi1E",
    quote:
      "This is so good… I hear myself and think for goodness sake I sound like my mum! … I'll practice these as my daughter is the love of my life.",
    handle: "@Diana-007",
  },
  {
    id: "Ugx3WSPnIQh8tTYbohR4AaABAg",
    videoId: "fLxxo6vFi1E",
    quote:
      "The one gem I did pull out of this is to say: 'I really love hearing your voice, it brightens my day.'",
    handle: "@aopLib19",
  },
  {
    id: "UgwudhvRX76yBg6CdWt4AaABAg",
    videoId: "fLxxo6vFi1E",
    quote:
      "I learnt to respect more my children when I realized how I treat another person of the same age as my son.",
    handle: "@mangensukilufya1233",
  },
];

// &lc= opens the video with this comment shown first ("Highlighted comment")
const commentUrl = (t: Testimonial) =>
  `https://www.youtube.com/watch?v=${t.videoId}&lc=${t.id}`;

export function Testimonials() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>From our YouTube community</span>
          <h2 id="testimonials-heading" className={styles.title}>
            What viewers tell us
          </h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((item) => (
            <figure key={item.id} className={styles.card}>
              <div className={styles.quoteMark} aria-hidden="true">&ldquo;</div>

              <blockquote className={styles.quote} cite={commentUrl(item)}>
                {item.quote}
              </blockquote>

              <figcaption className={styles.author}>
                <span className={styles.authorName}>{item.handle}</span>
                <a
                  className={styles.authorDetail}
                  href={commentUrl(item)}
                  target="_blank"
                  rel="noopener nofollow"
                  aria-label={`View ${item.handle}'s comment on YouTube (opens in new tab)`}
                >
                  View comment on YouTube →
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}