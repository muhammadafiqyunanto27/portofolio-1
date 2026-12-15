import type { PortfolioConfig, Project } from "@/types/portfolio";

const rawSiteUrl =
  import.meta.env?.PUBLIC_SITE_URL ?? "https://nadiahartono.studio";
const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const portfolioData: PortfolioConfig = {
  site: {
    title: "Nadia Hartono — Independent Creative Director & Visual Designer",
    description:
      "Portfolio of Nadia Hartono, an independent creative director and visual designer crafting editorial brand identities, considered digital interfaces, and tactile visual campaigns.",
    siteUrl: SITE_URL,
    locale: "en_US",
    ogImage: "/images/creative-campaign.webp",
  },
  profile: {
    name: "Nadia Hartono",
    firstName: "Nadia",
    lastName: "Hartono",
    role: "Creative Director & Visual Designer",
    eyebrow: "Independent Creative Professional",
    tagline:
      "Shaping quiet, enduring brand worlds across identity, digital design, and editorial direction.",
    location: "Jakarta · Available Worldwide",
    availability: "Open for Q1–Q2 2027 commissions",
    email: "hello@nadiahartono.studio",
  },
  navigation: {
    links: [
      { label: "Work", href: "/#work" },
      { label: "About", href: "/#about" },
      { label: "Expertise", href: "/#expertise" },
      { label: "Contact", href: "/#contact" },
    ],
    cta: {
      label: "Let's Talk",
      href: "/#contact",
    },
  },
  hero: {
    eyebrow: "Independent Creative Professional",
    specialty: "Brand Identity · Digital Editorial · Art Direction",
    intro:
      "Creative director and visual designer crafting enduring brand identities, considered digital experiences, and natural-light editorial photography for cultural spaces and modern founders.",
    primaryCta: {
      label: "View Selected Works",
      href: "/#work",
    },
    secondaryCta: {
      label: "Get in Touch",
      href: "/#contact",
    },
    portrait: {
      src: "/images/editorial-portrait.webp",
      alt: "Editorial portrait of Nadia Hartono wearing a neutral textured knit sweater against warm walnut wood paneling in soft studio light",
      caption: "Nadia Hartono — Studio Portrait, 2026",
      width: 1100,
      height: 1375,
      objectPosition: "object-top",
    },
    supportingImage: {
      src: "/images/creative-workspace.webp",
      alt: "Minimalist timber studio desk with architectural task lamp and clean white wall",
      caption: "Studio Desk — Jakarta",
      width: 1200,
      height: 900,
      objectPosition: "object-center",
    },
    metrics: [
      { label: "Practice", value: "9+ Years" },
      { label: "Focus", value: "Identity · UI · Photo" },
      { label: "Base", value: "Jakarta · Global" },
    ],
    editionLabel: "Selected Portfolio — Ed. 2026",
  },
  selectedWorks: {
    eyebrow: "01 · Selected Works",
    headline:
      "Works shaped by restraint, material clarity, and typographic discipline.",
    description:
      "A curated index of commissions spanning identity systems, editorial web platforms, architectural studies, and seasonal campaigns.",
    projects: [
      {
        slug: "kanso-botanicals",
        index: "01",
        title: "Kanso Botanicals",
        category: "Brand Identity",
        year: "2026",
        client: "Kanso Apothecary Co.",
        role: "Creative Direction & Packaging System",
        timeline: "14 Weeks",
        summary:
          "A tactile apothecary identity and packaging system rooted in glass clarity, quiet typography, and botanical skincare formulations.",
        thumbnail: "/images/branding-identity.webp",
        thumbnailAlt:
          "Minimalist glass skincare essence bottles and crisp uncoated paper packaging box on a warm ochre studio backdrop",
        thumbnailWidth: 1440,
        thumbnailHeight: 900,
        thumbnailPosition: "object-center",
        aspectClass: "aspect-[16/10]",
        layoutClass: "md:col-span-1 lg:col-span-7",
        challenge:
          "Kanso Botanicals needed to transition from an independent apothecary workshop into an international skincare house without losing the intimacy and ingredient honesty of its small-batch origins.",
        approach:
          "Rather than relying on ornate decorative labels, we built the visual system around transparent glass, matte uncoated cartons, warm botanical amber tones, and disciplined serif typography that lets each formulation stand out naturally.",
        outcome:
          "Launched across flagship retail stockists in Kyoto, Melbourne, and Singapore, establishing an unmistakable shelf presence and cohesive unboxing ritual across 18 formulations.",
        deliverables: [
          "Brand Strategy & Positioning",
          "Visual Identity & Custom Wordmark",
          "Primary & Secondary Packaging",
          "Print & Material Specification",
          "Art Direction Guidelines",
        ],
        gallery: [
          {
            src: "/images/branding-identity.webp",
            alt: "Minimalist glass essence bottles and uncoated secondary carton",
            caption:
              "01 / Primary formulation bottles and uncoated botanical carton.",
            width: 1440,
            height: 900,
            objectPosition: "object-center",
            aspectClass: "aspect-[16/10]",
          },
          {
            src: "/images/lifestyle-supporting.webp",
            alt: "Overhead flat-lay of studio sketchbook, pencil, and ceramic coffee cup on dark slate",
            caption:
              "02 / Packaging grid sketches and studio material notes.",
            width: 1200,
            height: 900,
            objectPosition: "object-center",
            aspectClass: "aspect-[4/3]",
          },
        ],
      },
      {
        slug: "atelier-vesper",
        index: "02",
        title: "Atelier Vesper",
        category: "Website & UI Design",
        year: "2025",
        client: "Atelier Vesper Architecture & Gallery",
        role: "Digital Art Direction & UI Architecture",
        timeline: "10 Weeks",
        summary:
          "An editorial exhibition archive and digital workspace designed to mirror the calm pacing of a contemporary architecture gallery.",
        thumbnail: "/images/uiux-showcase.webp",
        thumbnailAlt:
          "Minimalist studio desk showcasing a silver laptop, external display, amber bottle, and editorial sketchbook",
        thumbnailWidth: 1100,
        thumbnailHeight: 1375,
        thumbnailPosition: "object-center",
        aspectClass: "aspect-[4/5]",
        layoutClass: "md:col-span-1 lg:col-span-4 lg:col-start-9 lg:mt-14",
        challenge:
          "Atelier Vesper had accumulated a decade of architectural monographs, exhibition essays, and spatial studies that felt buried inside a rigid, template-driven portfolio site.",
        approach:
          "We structured the digital flagship like a collectible print catalogue—pairing asymmetric whitespace, generous rhythm, indexical metadata, and responsive image ratios that preserve each room's original composition.",
        outcome:
          "Average time spent inside exhibition essays more than doubled following launch, while curatorial inquiries from cultural institutions increased steadily across Europe and Asia.",
        deliverables: [
          "Information Architecture",
          "Editorial Design System",
          "Responsive Web & UI Design",
          "Typography & Motion Direction",
          "Front-End Implementation Spec",
        ],
        gallery: [
          {
            src: "/images/uiux-showcase.webp",
            alt: "Atelier Vesper digital exhibition workspace on laptop and studio display",
            caption:
              "01 / Editorial interface system tested across studio viewports.",
            width: 1100,
            height: 1375,
            objectPosition: "object-center",
            aspectClass: "aspect-[4/5]",
          },
          {
            src: "/images/creative-workspace.webp",
            alt: "Timber design desk with architectural lamp in natural daylight",
            caption:
              "02 / Studio environment where print proportions became digital grids.",
            width: 1200,
            height: 900,
            objectPosition: "object-center",
            aspectClass: "aspect-[4/3]",
          },
        ],
      },
      {
        slug: "quiet-architecture",
        index: "03",
        title: "Quiet Architecture",
        category: "Editorial Photography",
        year: "2025",
        client: "Monolith Cultural Press",
        role: "Lead Photographer & Visual Editor",
        timeline: "8 Weeks",
        summary:
          "A medium-format photographic study examining how afternoon daylight carves crisp geometry across cast concrete and architectural voids.",
        thumbnail: "/images/architecture-interior.webp",
        thumbnailAlt:
          "Minimalist raw concrete architectural interior with dramatic diagonal sunlight and geometric shadows",
        thumbnailWidth: 1100,
        thumbnailHeight: 1375,
        thumbnailPosition: "object-center",
        aspectClass: "aspect-[4/5]",
        layoutClass: "md:col-span-1 lg:col-span-4 lg:mt-2",
        challenge:
          "Commissioned for a biennial print volume on contemporary civic spaces, the series needed to capture architectural stillness without staged props or artificial lighting rigs.",
        approach:
          "Every photograph was captured exclusively under natural solar progression between 15:30 and 17:15, allowing grazing shadows to define structural depth and tonal nuance across raw concrete volumes.",
        outcome:
          "Published as a 160-page linen-bound monograph and exhibited in a touring photographic showcase in Jakarta and Tokyo.",
        deliverables: [
          "On-Location Architectural Photography",
          "Color Grading & Film Emulation",
          "Editorial Sequencing & Pacing",
          "Print Pre-Press Supervision",
        ],
        gallery: [
          {
            src: "/images/architecture-interior.webp",
            alt: "Sunlit raw concrete interior corner with sharp geometric shadow",
            caption:
              "01 / Plate IV — North concrete atrium at 16:20 local solar time.",
            width: 1100,
            height: 1375,
            objectPosition: "object-center",
            aspectClass: "aspect-[4/5]",
          },
          {
            src: "/images/editorial-fashion.webp",
            alt: "Natural light editorial portrait of creative director outdoors",
            caption:
              "02 / Field production portrait during site light scouting.",
            width: 1100,
            height: 1375,
            objectPosition: "object-top",
            aspectClass: "aspect-[4/5]",
          },
        ],
      },
      {
        slug: "solstice-objects",
        index: "04",
        title: "Solstice Objects",
        category: "Creative Campaign",
        year: "2024",
        client: "Solstice Ceramic Studio",
        role: "Campaign Direction & Set Styling",
        timeline: "6 Weeks",
        summary:
          "A seasonal campaign and tactile lookbook celebrating hand-thrown stoneware vessels, raw mineral glazes, and quiet domestic rituals.",
        thumbnail: "/images/creative-campaign.webp",
        thumbnailAlt:
          "Collection of sculptural handmade ceramic vases in warm neutral earth tones arranged on pale wood",
        thumbnailWidth: 1440,
        thumbnailHeight: 900,
        thumbnailPosition: "object-center",
        aspectClass: "aspect-[16/10]",
        layoutClass: "md:col-span-1 lg:col-span-7 lg:col-start-6 lg:mt-10",
        challenge:
          "Solstice wanted its autumn collection campaign to communicate the weight, glaze imperfection, and calm permanence of stoneware rather than fast-moving e-commerce urgency.",
        approach:
          "Working alongside a ceramicist and spatial stylist, we composed tactile still-life studies on pale timber surfaces in soft diffused light, pairing quiet object photography with an unhurried editorial lookbook.",
        outcome:
          "The seasonal edition sold through its inaugural production run within three weeks, accompanied by editorial features in independent design journals.",
        deliverables: [
          "Campaign Concept & Narrative",
          "Set Design & Prop Direction",
          "Still-Life Photography",
          "Digital Lookbook Layout",
        ],
        gallery: [
          {
            src: "/images/creative-campaign.webp",
            alt: "Handcrafted stoneware ceramic vessels in warm earth tones",
            caption:
              "01 / Key campaign still-life — mineral stoneware vessels on pale birch.",
            width: 1440,
            height: 900,
            objectPosition: "object-center",
            aspectClass: "aspect-[16/10]",
          },
          {
            src: "/images/lifestyle-supporting.webp",
            alt: "Studio sketchbook, pencil, and coffee cup on dark surface",
            caption:
              "02 / Lookbook sequencing notes and editorial pacing boards.",
            width: 1200,
            height: 900,
            objectPosition: "object-center",
            aspectClass: "aspect-[4/3]",
          },
        ],
      },
    ],
  },
  about: {
    eyebrow: "02 · About",
    headline:
      "Designing with editorial restraint—where space, typography, and light carry the voice.",
    paragraphs: [
      "I am Nadia Hartono, an independent creative director and visual designer with nine years of experience shaping brand identities, digital platforms, and photographic direction for cultural spaces, lifestyle founders, and design-led businesses.",
      "Trained in graphic design and editorial publishing before moving into interactive UI and spatial art direction, I work deliberately with a small number of clients each year—stripping away visual noise until only what is essential, tactile, and enduring remains.",
    ],
    primaryImage: {
      src: "/images/editorial-fashion.webp",
      alt: "Natural light editorial portrait of Nadia Hartono outdoors in warm terracotta linen",
      caption: "Field study & natural light direction.",
      width: 1100,
      height: 1375,
      objectPosition: "object-top",
    },
    supportingImage: {
      src: "/images/lifestyle-supporting.webp",
      alt: "Overhead flat-lay of blank studio sketchbook, wooden coaster, coffee cup, and pencil on dark slate",
      caption: "Daily studio notes and layout studies.",
      width: 1200,
      height: 900,
      objectPosition: "object-center",
    },
    facts: [
      { label: "Experience", value: "9+ Years Independent & Studio" },
      { label: "Based In", value: "Jakarta — Working Globally" },
      { label: "Practice", value: "Identity, UI & Art Direction" },
      { label: "Approach", value: "Research-led, Tactile, Unhurried" },
    ],
    experience: [
      {
        period: "2022 — Present",
        role: "Principal Creative Director",
        organization: "Nadia Hartono Studio",
        location: "Jakarta / Remote",
      },
      {
        period: "2019 — 2022",
        role: "Senior Visual & Digital Designer",
        organization: "Forma & Line Practice",
        location: "Singapore",
      },
      {
        period: "2017 — 2019",
        role: "Editorial Designer",
        organization: "Kala Cultural Press",
        location: "Jakarta",
      },
    ],
  },
  expertise: {
    eyebrow: "03 · Expertise",
    headline: "A focused practice built around clarity and craft.",
    description:
      "Every engagement combines strategic framing with hands-on visual execution—ensuring cohesion from first concept to final production.",
    studioImage: {
      src: "/images/creative-workspace.webp",
      alt: "Minimalist studio timber worktable with grey architectural lamp against a bright plaster wall",
      caption: "Quiet studio desk for identity & editorial sprints.",
      width: 1200,
      height: 900,
      objectPosition: "object-center",
    },
    items: [
      {
        index: "01",
        title: "Brand Identity & Direction",
        summary:
          "Cohesive visual systems grounded in typographic character, thoughtful material choices, and quiet longevity rather than fleeting trends.",
        capabilities: [
          "Brand Architecture",
          "Wordmarks & Logotypes",
          "Typography Systems",
          "Packaging & Print Spec",
          "Design Guidelines",
        ],
        icon: "compass",
      },
      {
        index: "02",
        title: "Digital & UI Design",
        summary:
          "Editorial websites, interactive portfolios, and refined product interfaces crafted with clear hierarchy, responsive poise, and accessible precision.",
        capabilities: [
          "Art Direction",
          "Interface Systems",
          "Responsive Web Design",
          "Interactive Prototypes",
          "Design-to-Code QA",
        ],
        icon: "layout",
      },
      {
        index: "03",
        title: "Editorial Photography",
        summary:
          "Natural-light portraiture, architectural studies, and tactile still-life imagery directed to anchor brand storytelling with authenticity.",
        capabilities: [
          "Visual Storytelling",
          "Portraiture",
          "Architectural Studies",
          "Still-Life Direction",
          "Color & Sequencing",
        ],
        icon: "aperture",
      },
      {
        index: "04",
        title: "Creative Campaigns",
        summary:
          "End-to-end launch direction unifying physical sets, digital lookbooks, and editorial copy into a singular, memorable narrative.",
        capabilities: [
          "Campaign Concepts",
          "Set & Prop Styling",
          "Lookbook Design",
          "Exhibition Graphics",
          "Launch Supervision",
        ],
        icon: "layers",
      },
    ],
  },
  contact: {
    eyebrow: "04 · Contact",
    headline: "Have a thoughtful project in mind? Let's shape it together.",
    description:
      "Available for select brand identity, digital design, and art direction commissions worldwide. Share a brief note with your timeline and scope.",
    primaryCtaLabel: "Send an Email",
    mailtoSubject: "Project Inquiry — Portfolio",
  },
  socials: [
    {
      label: "Email",
      handle: "hello@nadiahartono.studio",
      href: "mailto:hello@nadiahartono.studio?subject=Project%20Inquiry%20%E2%80%94%20Portfolio",
      platform: "email",
    },
    {
      label: "Instagram",
      handle: "@nadiahartono.studio",
      href: "https://instagram.com/nadiahartono.studio",
      platform: "instagram",
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/nadiahartono",
      href: "https://linkedin.com/in/nadiahartono",
      platform: "linkedin",
    },
  ],
};

export function getProjectBySlug(slug: string): Project | undefined {
  return portfolioData.selectedWorks.projects.find(
    (project) => project.slug === slug
  );
}

export function getNextProject(currentSlug: string): Project {
  const projects = portfolioData.selectedWorks.projects;
  const currentIndex = projects.findIndex(
    (project) => project.slug === currentSlug
  );
  const nextIndex =
    currentIndex === -1 ? 0 : (currentIndex + 1) % projects.length;
  return projects[nextIndex] ?? projects[0]!;
}
