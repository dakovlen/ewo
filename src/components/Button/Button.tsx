import Link from "next/link";
import styles from "./Button.module.css";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  /** Use a plain <a> (e.g. mailto: links or external URLs) instead of next/link. */
  external?: boolean;
};

export function Button({ href, children, variant = "solid", external = false }: Props) {
  const className = `${styles.base} ${variant === "ghost" ? styles.ghost : styles.solid}`;

  if (external) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
