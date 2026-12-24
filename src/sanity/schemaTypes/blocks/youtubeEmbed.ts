import { defineField, defineType } from 'sanity';

const YOUTUBE_URL_RE = /(youtube\.com\/watch\?v=|youtube\.com\/shorts\/|youtu\.be\/)/;

export const youtubeEmbed = defineType({
  name: 'youtubeEmbed',
  title: 'YouTube Video',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'YouTube Video URL',
      type: 'url',
      validation: (Rule) =>
        Rule.uri({ scheme: ['https'], allowRelative: false }).custom((value) =>
          !value || YOUTUBE_URL_RE.test(value) ? true : 'Must be a valid YouTube video URL',
        ),
    }),
    defineField({
      name: 'title',
      title: 'Video title',
      description:
        'Назва відео, як на YouTube. Її чують користувачі скрінрідерів на кнопці «Play» (необов\'язково, але бажано).',
      type: 'string',
      validation: (Rule) => Rule.max(120),
    }),
  ],
  preview: {
    select: {
      url: 'url',
      videoTitle: 'title',
    },
    prepare(selection) {
      return {
        title: selection.videoTitle || 'YouTube Video',
        subtitle: selection.url,
      };
    },
  },
});
