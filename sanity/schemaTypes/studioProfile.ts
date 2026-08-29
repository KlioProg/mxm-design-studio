import { defineField, defineType } from 'sanity'

export const studioProfile = defineType({
  name: 'studioProfile',
  title: 'Studio Profile',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Studio Name',
      type: 'string',
      initialValue: 'MXM Design Studio',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
    }),
    defineField({
      name: 'intro',
      title: 'Intro Paragraph',
      type: 'text',
      description: 'Short studio text shown under the featured project layout.',
    }),
    defineField({
      name: 'featuredProjectsLabel',
      title: 'Featured Projects Label',
      type: 'string',
      initialValue: 'Featured Projects',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Hero Subtitle',
      type: 'text',
    }),
  ],
  preview: {
    select: {
      title: 'name',
    },
  },
})
