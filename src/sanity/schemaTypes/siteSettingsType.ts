import { defineArrayMember, defineField, defineType } from "sanity";
import { ControlsIcon } from "@sanity/icons";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  icon: ControlsIcon,
  groups: [
    { name: "home", title: "Homepage", default: true },
    { name: "legacy", title: "Legacy" },
  ],
  fields: [
    defineField({
      name: "startHerePosts",
      title: "Start here",
      description:
        "Статті для блоку «Start here» на головній, у потрібному порядку. Рекомендовано 6, лише переписані статті.",
      type: "array",
      group: "home",
      of: [defineArrayMember({ type: "reference", to: [{ type: "post" }] })],
      validation: (rule) => rule.max(6).unique(),
    }),
    defineField({
      name: "homeFaqs",
      title: "Homepage FAQ",
      description: "Питання для блоку FAQ на головній (і для FAQPage schema).",
      type: "array",
      group: "home",
      of: [defineArrayMember({ type: "reference", to: [{ type: "faq" }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "homePage",
      title: "Home page (PageBuilder, не використовується)",
      description:
        "Головна зараз зібрана з компонентів у коді. Поле лишається, щоб не втратити дані.",
      type: "reference",
      group: "legacy",
      to: [{ type: "page" }],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Site Settings",
      };
    },
  },
});
