import { defineField, defineType } from "sanity";
import { DocumentPdfIcon } from "@sanity/icons";

export const resourceType = defineType({
  name: "resource",
  title: "Resource (download link)",
  type: "document",
  icon: DocumentPdfIcon,
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Внутрішня назва, щоб ти впізнавав цей файл.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "Лінк буде /d/<slug>. Саме його вставляєш в опис під відео.",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "file",
      title: "PDF file",
      type: "file",
      description: "Завантаж сюди PDF. Лінк /d/<slug> відкриватиме саме його.",
      options: { storeOriginalFilename: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "opens",
      title: "Opens",
      type: "number",
      description: "Скільки разів відкрили лінк. Оновлюється автоматично.",
      initialValue: 0,
      readOnly: true,
    }),
  ],
  preview: {
    select: { title: "title", slug: "slug.current", opens: "opens" },
    prepare({ title, slug, opens }) {
      return {
        title: title || "(untitled)",
        subtitle: `/d/${slug ?? "…"} · ${opens ?? 0} opens`,
      };
    },
  },
});