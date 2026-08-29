import { defineQuery } from 'next-sanity'

export const studioProfileQuery = defineQuery(`
  *[_type == "studioProfile"][0]{
    _id,
    name,
    tagline,
    intro,
    featuredProjectsLabel,
    heroImage,
    heroTitle,
    heroSubtitle
  }
`)

export const featuredProjectsQuery = defineQuery(`
  *[_type == "project"] | order(featuredOrder asc) {
    _id,
    title,
    slug,
    location,
    year,
    shortDescription,
    image,
    featuredOrder
  }
`)
