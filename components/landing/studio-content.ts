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
  alt?: string;
  category?: string;
  status?: string;
  role?: string;
  collaborators?: string;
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
  {
    _id: "samal-rest-house",
    title: "Samal Rest House Development",
    location: "Island Garden City of Samal",
    year: 2025,
    category: "Private rest house",
    status: "For construction",
    role: "Design and planning",
    image: "/work/samal-featured.webp",
    alt: "Single-storey rest house with deep eaves, an open veranda and a terraced garden",
    shortDescription: "An open plan and shaded outdoor deck frame views from a hilltop in Samal.",
  },
  {
    _id: "orange-groove-residence",
    title: "Orange Groove Residence",
    location: "Matina, Davao City",
    year: 2025,
    category: "Two-storey residence",
    status: "For construction",
    role: "Design and planning",
    image: "/work/orange-groove-featured.webp",
    alt: "Two-storey residence with stone cladding, timber accents and a projecting roof",
  },
  {
    _id: "mintal-apartment",
    title: "Mintal Apartment Development",
    location: "Mintal, Davao City",
    year: 2022,
    category: "Apartment and commercial development",
    status: "Design development",
    role: "Architect and designer",
    image: "/work/mintal-apartment.webp",
    alt: "Street-level visualization of apartment balconies and timber screens",
    shortDescription: "A mixed-use apartment and commercial development near a high school and university in Mintal.",
  },
  {
    _id: "inland-resort",
    title: "Inland Resort Development",
    location: "Davao de Oro",
    year: 2023,
    category: "Private inland resort",
    status: "Design development",
    role: "Design and planning",
    image: "/work/inland-resort-featured.webp",
    alt: "Aerial visualization of a resort arranged among trees on a mountainside",
    shortDescription: "A mountainside resort concept drawing on local vernacular architecture.",
  },
  {
    _id: "cotabato-commercial",
    title: "Cotabato Commercial Building",
    location: "Cotabato City",
    year: 2023,
    category: "Two-storey commercial and retail building",
    status: "Design development",
    role: "Architect and designer",
    image: "/work/cotabato-commercial.webp",
    alt: "Corner view of a two-storey commercial building with glazed shopfronts",
    shortDescription: "The design uses earth tones and clean lines to distinguish the retail and office spaces.",
  },
  {
    _id: "agdao-residence",
    title: "Agdao Residential Project",
    location: "Agdao, Davao City",
    year: 2021,
    category: "Residence",
    status: "Completed",
    role: "Architect and designer",
    image: "/work/agdao-residence.webp",
    alt: "Street photograph of the completed Agdao residence behind a metal gate",
  },
  {
    _id: "cor-jesu-graduate-school",
    title: "Cor Jesu Graduate School",
    location: "Digos City",
    year: 2020,
    category: "University and institutional complex",
    status: "Design development",
    role: "Architect and designer",
    collaborators: "Ar. Salvador Mascardo and Ar. Neil Punsalan",
    image: "/work/cor-jesu-graduate-school-rear.webp",
    alt: "Visualization of the Cor Jesu Graduate School rear entrance with red façades",
    shortDescription: "The graduate school is part of the Cor Jesu College design and master plan in Digos City.",
  },
];

const additionalWorks: Project[] = [
  { _id: "toril-residence", title: "Toril Residence", location: "Toril, Davao City", year: 2025, category: "Single-storey residence", status: "Building permit processing", role: "Design and planning", image: "/work/toril-interior.webp", alt: "Toril Residence interior visualization with timber finishes and a daylight-lit dining room" },
  { _id: "cotabato-housing", title: "Cotabato Housing Development", location: "Cotabato City", year: 2022, category: "Housing and estate development", status: "Design development", role: "Design and planning", image: "/work/cotabato-housing.webp", alt: "Aerial visualization of the proposed Cotabato housing development", shortDescription: "A proposed neighbourhood for cooperative members and households relocating from the city centre." },
  {
    _id: "spamast-administration-building",
    title: "SPAMAST Administration Building",
    location: "Malita, Davao Occidental",
    year: 2021,
    category: "Office and administration building",
    status: "Design development",
    role: "Architect and designer",
    collaborators: "Ar. Salvador Mascardo and SMM Associates",
    image: "/work/spamast-admin-building.webp",
    alt: "SPAMAST administration building proposal with vertical fins across a three-storey glazed facade",
  },
];

export function projectHref(project: Project) {
  return `/works/${encodeURIComponent(project._id)}`;
}

export function selectPortfolioProjects(projects: Project[] = []) {
  const seen = new Set<string>();
  const ids = new Set<string>();

  return [...featured, ...additionalWorks, ...projects].filter(project => {
    const title = project.title.toLowerCase()
      .replace(/\b(?:project|development|building)\b/g, "")
      .replace(/[^\p{L}\p{N}]/gu, "")
      .replace("orangegroove", "orangegrove")
      .replace("agdaoresidential", "agdaoresidence");
    if (!project.image || ids.has(project._id) || title.includes("cotabatocommunitymosque") || seen.has(title)) return false;
    seen.add(title);
    ids.add(project._id);
    return true;
  });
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
