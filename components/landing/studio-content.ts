export const studio = {
  name: "MXM Design Studio",
  title: "Architecture is at the heart of everything we do.",
  intro: "Founded in 2017, MXM is a Davao-based design and consulting studio. Our work began with homes and commercial buildings and expanded to include interiors, planning and allied engineering.",
  approach: "Our approach is guided by a quiet appreciation for simplicity, context and craftsmanship. We look beyond the physical form of a building, considering how spaces are experienced, how they evolve and how they become part of everyday life.",
  email: "mxmdesignstudio88@gmail.com",
  phone: "+63 917 682 0063",
  streetAddress: "Blk 13 Lot 32, Sinai St.",
  neighborhood: "Wellspring Village II",
  location: "Davao City, Philippines",
};

export const studioPhoneHref = `tel:${studio.phone.replaceAll(" ", "")}`;

export function enquiry(subject = "Project enquiry", body = "") {
  const draft = body ? `&body=${encodeURIComponent(body)}` : "";
  return `mailto:${studio.email}?subject=${encodeURIComponent(subject)}${draft}`;
}

export const photos = {
  exterior: "/work/toril-residence.webp",
  dining: "/work/toril-dining.webp",
};

export type Project = {
  _id: string;
  title: string;
  location?: string | null;
  year?: number | string | null;
  shortDescription?: string | null;
  image?: string | null;
};

export type Profile = {
  name?: string;
  tagline?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroImage?: string;
  intro?: string;
  featuredProjectsLabel?: string;
};

export const featured: Project[] = [
  { _id: "orange-groove-residence", title: "Orange Groove Residence", location: "Matina, Davao City", year: 2025, image: "/work/orange-groove-residence.webp" },
  { _id: "samal-rest-house", title: "Samal Rest House", location: "Island Garden City of Samal", year: 2025, image: "/work/samal-site-overview.webp" },
  { _id: "toril-residence", title: "Toril Residence", location: "Toril, Davao City", year: 2025, image: "/work/toril-interior.webp" },
  { _id: "cotabato-housing", title: "Cotabato Housing Development", location: "Cotabato City", year: 2022, image: "/work/cotabato-housing.webp" },
];

export function selectFeaturedProjects(projects: Project[] = []) {
  const seen = new Set<string>();

  return [...projects, ...featured].filter(project => {
    const title = project.title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    if (!project.image || title === "cotabatocommunitymosque" || seen.has(title)) return false;
    seen.add(title);
    return true;
  }).slice(0, featured.length);
}

export const disciplines = [
  {
    name: "Architecture",
    project: "Samal Rest House Development",
    image: "/work/samal-rest-house-exterior.webp",
    aspectRatio: 514 / 289,
    alt: "Visualization of the Samal Rest House from the garden, with deep eaves over the veranda",
    description: "At the Samal Rest House, a low profile and open plan frame views across the islands, while deep eaves shelter the outdoor deck.",
  },
  {
    name: "Architectural Interiors",
    project: "Toril Residence",
    image: "/work/toril-interior.webp",
    aspectRatio: 1400 / 788,
    alt: "Residential dining room with timber finishes and tall windows",
    description: "We bring layout, finishes and lighting together around the way people use a room. At the Toril Residence, the dining area opens into the kitchen beneath a timber-lined ceiling.",
  },
  {
    name: "Allied Engineering",
    project: "Cotabato Commercial Project · Ground-floor plan",
    image: "/work/cotabato-commercial-plan.webp",
    aspectRatio: 652 / 755,
    alt: "Ground-floor architectural plan showing the layout, parking and structural grid",
    description: "Our allied engineers provide civil and structural design, along with mechanical, electrical, plumbing and sanitary services.",
  },
  {
    name: "Planning",
    project: "Cotabato Housing Development",
    image: "/work/cotabato-housing.webp",
    aspectRatio: 1350 / 855,
    alt: "Aerial visualization of housing blocks, streets and shared open spaces",
    description: "We plan how buildings, access and shared spaces fit together. The Cotabato proposal lays out a new neighbourhood for cooperative members and households relocating from the city core.",
  },
  {
    name: "Consulting",
    project: "Inland Resort Development, Davao de Oro",
    image: "/work/inland-resort.webp",
    aspectRatio: 679 / 382,
    alt: "Aerial visualization of a resort laid out on a wooded hillside",
    description: "We advise on design and building systems, drawing on experience in full building design and the adaptive reuse of underused buildings.",
  },
] as const;
