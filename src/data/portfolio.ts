export interface PortfolioProject {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  overview: string;
  challenge: string;
  approach: string;
  results: string[];
  services: string[];
  industry: string;
  year: string;
  role: string;
  imageUrl?: string;
  featured?: boolean;
}

export const profileContent = {
  name: "Nooh Hamid",
  roles: ["Digital Marketing", "Social Media", "Content Creation"],
  introduction:
    "Marketing professional with hands-on experience in social media management, short-form video production, content creation, brand communication and digital promotion. I have worked with businesses across food, retail and hospitality, creating content designed to strengthen their online presence and connect with their audiences. My approach combines creative storytelling with an understanding of marketing fundamentals and audience engagement.",
  skills: [
    "Social media management",
    "Content planning",
    "Short-form video creation",
    "Video editing",
    "Brand storytelling",
    "Digital marketing",
    "Social media advertising support",
    "Campaign promotion",
    "Creative communication",
  ],
  education: {
    qualification: "Bachelor of Business Administration (BBA), Marketing",
    institution: "International Islamic University Islamabad (IIUI)",
    completed: "2026",
    cgpa: "3.03/4.00",
  },
  links: [
    { name: "Instagram", label: "@noahxplorer", href: "https://www.instagram.com/noahxplorer" },
    { name: "Fiverr", label: "@noahhamid1", href: "https://www.fiverr.com/noahhamid1" },
    { name: "LinkedIn", label: "linkedin.com/in/nooh-hamid-37a370256", href: "https://www.linkedin.com/in/nooh-hamid-37a370256" },
  ],
  workSamples: "Available upon request",
  closing:
    "I’m interested in opportunities to help brands communicate clearly, create engaging content and grow their digital presence.",
};

export const defaultPortfolio: PortfolioProject[] = [
  {
    slug: "bruzoo-official",
    name: "Bruzoo Official",
    category: "Food & Beverage",
    tagline: "Burger campaigns built to stop the scroll and start an order.",
    description:
      "Promotional video content for burger and delivery campaigns, alongside social media support to help Bruzoo stay connected with its audience.",
    overview:
      "Bruzoo Official needed promotional content that made its burgers and delivery offers feel immediate — content built to stop the scroll and turn appetite into an order.",
    challenge:
      "Food content moves fast on social feeds. Each burger and delivery promotion needed to feel clear, appetising and worth acting on within the first few seconds.",
    approach:
      "Short-form video was planned around signature menu items and delivery moments, supported by social media content that kept the brand active and recognisable between campaigns.",
    results: [
      "Promotional video content for burger and delivery campaigns",
      "Social media support that kept the brand visible and consistent",
      "Mobile-first creative shaped around how food content is watched",
    ],
    services: ["Short-form video", "Social media content", "Campaign promotion"],
    industry: "Food & Beverage",
    year: "2025",
    role: "Short-form video & social content",
    featured: true,
  },
  {
    slug: "dollar-mall-official",
    name: "Dollar Mall Official",
    category: "Retail",
    tagline: "A launch campaign that made opening day feel worth the visit.",
    description:
      "Supported launch promotion and brand communication through campaign visuals and social media content.",
    overview:
      "Dollar Mall Official needed launch communication that introduced the store clearly and gave the opening a sense of occasion across digital channels.",
    challenge:
      "A new retail destination has a short window to create awareness. The launch needed to feel exciting while still communicating what the store offers.",
    approach:
      "Campaign visuals and social media content were developed around the launch message, creating a consistent look and voice across the promotion.",
    results: [
      "Launch campaign visuals built around the opening",
      "Brand communication tailored to social channels",
      "A consistent promotional presence through the launch window",
    ],
    services: ["Launch campaign", "Campaign visuals", "Brand communication"],
    industry: "Retail",
    year: "2025",
    role: "Launch campaign & brand communication",
    featured: true,
  },
  {
    slug: "wedrink",
    name: "WeDrink",
    category: "Food & Beverage",
    tagline: "Product storytelling made for a refreshment-first brand.",
    description:
      "Produced and supported social media content to showcase products and strengthen the brand’s digital presence.",
    overview:
      "WeDrink needed social content that presented its products clearly and made the brand feel refreshing, approachable and easy to remember.",
    challenge:
      "Drinks are visual products. The content had to make flavour and refreshment feel tangible in a crowded social feed.",
    approach:
      "Product-led social content and digital promotion were created to showcase the range, support online presence and keep the brand’s visual language consistent.",
    results: [
      "Product-focused social media content",
      "Digital promotion supporting the brand’s online presence",
      "Content shaped around a clear, consistent brand look",
    ],
    services: ["Product content", "Social media content", "Digital promotion"],
    industry: "Food & Beverage",
    year: "2025",
    role: "Product content & social media",
    featured: true,
  },
  {
    slug: "sufi-restaurant",
    name: "Sufi Restaurant",
    category: "Hospitality",
    tagline: "Restaurant content that sells the experience, not just the menu.",
    description:
      "Created restaurant-focused video and social media content to promote the dining experience and engage potential customers.",
    overview:
      "Sufi Restaurant needed content that captured the feeling of dining there and turned the restaurant experience into something people wanted to be part of.",
    challenge:
      "Restaurant promotion works best when it shows atmosphere as well as food. The content needed to make the dining experience feel inviting and shareable.",
    approach:
      "Restaurant-focused video and social media content were produced around the dining experience, helping the brand engage potential customers and strengthen its local presence.",
    results: [
      "Video content built around the dining experience",
      "Social media content designed for customer engagement",
      "Promotional assets supporting restaurant visibility",
    ],
    services: ["Restaurant video", "Social media content", "Brand storytelling"],
    industry: "Hospitality",
    year: "2024",
    role: "Restaurant video & social content",
  },
  {
    slug: "new-khyber-shinwari",
    name: "New Khyber Shinwari",
    category: "Hospitality",
    tagline: "Local restaurant visibility through consistent social content.",
    description:
      "Contributed video and social media content for restaurant promotion and online visibility.",
    overview:
      "New Khyber Shinwari needed consistent video and social content to keep the restaurant visible and give potential diners a clearer sense of the experience.",
    challenge:
      "Local restaurants need to stay present in a busy feed without losing the personality that makes them worth visiting.",
    approach:
      "Short-form video and social media content were created around restaurant promotion, helping the brand maintain an active presence and reach more of its local audience.",
    results: [
      "Video content supporting restaurant promotion",
      "Social media content for online visibility",
      "A more active and consistent digital presence",
    ],
    services: ["Short-form video", "Restaurant promotion", "Social media content"],
    industry: "Hospitality",
    year: "2024",
    role: "Video & social media content",
  },
  {
    slug: "islamabad-healthcare-regulatory-authority",
    name: "Islamabad Healthcare Regulatory Authority (IHRA)",
    category: "Public Health",
    tagline: "Public-health messages made clearer for the people who need them.",
    description:
      "Worked on public-health awareness content and digital communication materials, helping communicate important information to the public.",
    overview:
      "IHRA needed public-health awareness content that could communicate important information clearly and make it easier for the public to understand and act on.",
    challenge:
      "Public-health information has to be accurate, accessible and easy to understand. The content needed to communicate important guidance without adding confusion.",
    approach:
      "Public awareness content and digital communication materials were developed to present important information in a clear, approachable format for the public.",
    results: [
      "Public-health awareness content",
      "Digital communication materials built for clarity",
      "Content designed to make important information easier to understand",
    ],
    services: ["Public awareness content", "Digital communication", "Content creation"],
    industry: "Public Health",
    year: "2024",
    role: "Awareness content & digital communication",
  },
];

export const featuredPortfolio = defaultPortfolio.filter((project) => project.featured);

export function getPortfolioProject(slug: string) {
  return defaultPortfolio.find((project) => project.slug === slug) ?? null;
}
