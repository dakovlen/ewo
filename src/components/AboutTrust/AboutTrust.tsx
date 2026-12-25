import Link from "next/link";
import styles from "./AboutTrust.module.css";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" focusable="false">
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * E-E-A-T блок для /about: показує, хто стоїть за сайтом і за якими стандартами
 * ми пишемо. Посилання ведуть на сторінку авторів і секцію "How we write".
 */
export function AboutTrust() {
  return (
    <section className={styles.section} aria-label="About our authors and editorial standards">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Trust &amp; transparency</p>
        <h2 className={styles.heading}>The people and standards behind ElderlyWisdom</h2>

        <div className={styles.links}>
          <Link href="/authors" className={styles.card}>
            <span className={styles.cardTitle}>Meet our authors</span>
            <span className={styles.cardText}>
              Who writes for ElderlyWisdom and the experience they bring.
            </span>
            <span className={styles.cardArrow}>
              Visit authors <ArrowIcon />
            </span>
          </Link>

          <Link href="/#how-we-write-heading" className={styles.card}>
            <span className={styles.cardTitle}>How we research &amp; write</span>
            <span className={styles.cardText}>
              The process and sources behind every article we publish.
            </span>
            <span className={styles.cardArrow}>
              Our standards <ArrowIcon />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
