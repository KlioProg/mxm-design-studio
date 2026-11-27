type ResearchEntry = {
  title: string;
  year: number;
  authors: string;
  summary: string;
  source: string;
  href: string;
};

export const practiceResearch: readonly ResearchEntry[] = [
  {
    title: "Urban voids in the CBD of Davao City: Their potential towards sustainable infill development and inner urban regeneration",
    year: 2023,
    authors: "Karl Wendell C. Magno and Isidoro R. Malaque III",
    summary: "By mapping the built fabric of Davao’s Poblacion District, the authors identified five types of urban voids and explored how these spaces might support neighbourhood renewal.",
    source: "Architectural Science Association proceedings",
    href: "https://archscience.org/paper/urban-voids-in-the-cbd-of-davao-city-their-potential-towards-sustainable-infill-development-and-inner-urban-regeneration/",
  },
  {
    title: "Lost Spaces, New Futures: Urban voids as opportunities for sustainable urban transformation in Davao City, Philippines",
    year: 2025,
    authors: "Karl Wendell C. Magno and Isidoro R. Malaque III",
    summary: "Through surveys and field observation, the follow-up study investigated how people perceived underused spaces and which new uses they wanted to see there.",
    source: "Architectural Science Association proceedings",
    href: "https://archscience.org/paper/lost-spaces-new-futures-urban-voids-as-opportunities-for-sustainable-urban-transformation-in-davao-city-philippines/",
  },
];
