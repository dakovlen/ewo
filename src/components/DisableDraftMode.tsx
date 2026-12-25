"use client";

import Link from "next/link";
import { useDraftModeEnvironment } from "next-sanity/hooks";
import styles from "./DisableDraftMode.module.css";

export function DisableDraftMode() {
  const environment = useDraftModeEnvironment();

  // Only show the disable draft mode button when outside of Presentation Tool
  if (environment !== "live" && environment !== "unknown") {
    return null;
  }

  return (
    <Link
      href="/api/draft-mode/disable"
      prefetch={false}
      className={styles.button}
    >
      Disable Draft Mode
    </Link>
  );
}