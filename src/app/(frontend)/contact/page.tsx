import { Hero } from "@/components/blocks/Hero/Hero";
import { SocialTiles } from "@/components/social/SocialTiles";
import { contactMetadata } from "@/lib/metadata/contactMetadata";
import type { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  return contactMetadata;
};

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact ElderlyWisdom: Let’s Stay Connected"
        text="We’d love to hear from you. Whether you’re a reader with a question, a family member looking for resources, or someone with a correction or a story to share, write to us. For media inquiries or collaboration ideas, email us directly or reach us through our YouTube channel."
      />

      <section className="container mx-auto px-4 py-20 text-center flex justify-center">
        <SocialTiles />
      </section>
    </>
  );
}
