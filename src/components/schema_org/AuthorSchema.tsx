import { siteConfig } from "@/lib/siteConfig";
import { WithContext, Person } from "schema-dts";

const personSchema: WithContext<Person> = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Solan Voss",
  url: `${siteConfig.baseUrl}/authors/solan-voss`,
  image: `${siteConfig.baseUrl}/solan-voss.jpeg`,
  jobTitle: "Author",
  description:
    "Solan Voss is a pen name. Solan writes about parents and grown children for ElderlyWisdom.org, drawing on stories from the author's family and friends, and runs the ElderlyWisdom Mind YouTube channel.",
  sameAs: siteConfig.sameAs,
  worksFor: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.baseUrl,
  },
};

export function AuthorSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(personSchema),
      }}
    />
  );
}