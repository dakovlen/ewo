import styles from "./Testimonial.module.css";

// Раніше тут був вигаданий відгук («Margaret, 71, Columbus, Ohio»).
// Вигадані відгуки суперечать правилам сайту та Google, тож замість нього —
// чесна примітка від авторів: як користуватися журналом і що буде з email.
export function JournalTestimonial() {
  return (
    <section className={styles.section} aria-labelledby="journal-note-heading">
      <div className={styles.container}>
        <div className={styles.figure}>
          <h2 id="journal-note-heading" className={styles.heading}>
            A note before you begin
          </h2>

          <div className={styles.quote}>
            <p>
              There is no right way to use this journal. Do one day a week instead
              of one a day, skip a day that doesn&rsquo;t fit your family, or start
              in the middle. Many people find it easier to begin with a shared
              memory than with a difficult conversation.
            </p>
            <p>
              If a day brings up something painful, it is fine to put the journal
              down and come back to it later.
            </p>
            <p>
              The PDF arrives by email. You can unsubscribe from our emails at any
              time.
            </p>
          </div>

          <p className={styles.attribution}>
            <span className={styles.name}>Solan Voss &amp; Margaret Ellis</span>
            <span className={styles.location}>ElderlyWisdom.org</span>
          </p>
        </div>
      </div>
    </section>
  );
}
