export interface PageContent {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  imageUrl?: string;
  workflowSteps?: { title: string; desc: string }[];
  faqs?: { q: string; a: string }[];
}

export const servicesData: Record<string, PageContent> = {
  "web-development": {
    title: "Web Design & Development",
    subtitle: "A clear, confident home for your brand online.",
    description: "We design and build responsive websites that look distinctive, communicate clearly, and make it easy for people to take the next step. From landing pages to multi-page business sites, every project is shaped around your goals.",
    features: ["Custom website design", "Responsive development", "Landing pages and business sites", "Content management setup", "Performance and launch support"],
    imageUrl: "/images/services/web-development.webp",
    workflowSteps: [
      { title: "Discover", desc: "We learn about your business, audience, goals, and content." },
      { title: "Plan and design", desc: "We map the pages and create a visual direction for your site." },
      { title: "Build", desc: "We develop the approved design for desktop, tablet, and mobile." },
      { title: "Launch", desc: "We review the details with you and help prepare the site for launch." },
    ],
    faqs: [
      { q: "Can you redesign an existing website?", a: "Yes. We can refresh the structure, visual design, and content of an existing site." },
      { q: "Will the website work on mobile?", a: "Yes. Responsive layouts are part of our website design and development process." },
    ],
  },
  "graphic-design": {
    title: "Graphic Design",
    subtitle: "Visuals that make your message clear and memorable.",
    description: "From campaign graphics to presentations and digital assets, we create visual work that feels consistent with your brand and speaks to the people you want to reach.",
    features: ["Campaign and promotional graphics", "Social media design", "Presentation and pitch deck design", "Print-ready collateral", "Digital asset libraries"],
    imageUrl: "/images/services/content-creation.webp",
    workflowSteps: [
      { title: "Brief", desc: "We clarify the audience, message, format, and where the design will be used." },
      { title: "Creative direction", desc: "We agree on a visual approach that fits your brand and purpose." },
      { title: "Design", desc: "We create and refine the assets around your feedback." },
      { title: "Delivery", desc: "You receive organized files ready for the channels you need." },
    ],
  },
  "brand-identity": {
    title: "Brand Identity & Design",
    subtitle: "A distinctive identity, built to work everywhere.",
    description: "We bring your positioning and personality into a cohesive visual identity. The result gives your business a recognizable look across your website, social channels, presentations, and campaigns.",
    features: ["Logo and visual identity", "Color and typography systems", "Brand guidelines", "Business stationery", "Social and campaign templates"],
    imageUrl: "/images/services/brand-identity.webp",
    workflowSteps: [
      { title: "Understand", desc: "We explore your audience, market, ambitions, and existing brand." },
      { title: "Set a direction", desc: "We develop visual concepts and align on the strongest route." },
      { title: "Build the identity", desc: "We create the logo system, typography, colors, and supporting assets." },
      { title: "Equip your team", desc: "We package the files and guidance needed to use the identity consistently." },
    ],
  },
  "ui-ux-design": {
    title: "UI/UX & Product Design",
    subtitle: "Digital experiences made easier to use.",
    description: "We shape intuitive user journeys and polished interfaces for websites, apps, and digital products. The work starts with the people using your product and ends with clear, practical design files for your team.",
    features: ["User journey mapping", "Wireframes and prototypes", "Website and app interfaces", "Design systems", "Responsive layouts"],
    imageUrl: "/images/faq-design-process.webp",
    workflowSteps: [
      { title: "Learn", desc: "We understand your users, product goals, and current experience." },
      { title: "Map the journey", desc: "We organize information and define the important user flows." },
      { title: "Prototype", desc: "We turn the flows into interactive screens and visual patterns." },
      { title: "Handoff", desc: "We prepare clear design files and notes for development." },
    ],
  },
  "digital-marketing": {
    title: "Digital Marketing",
    subtitle: "Campaigns that connect creative work to clear goals.",
    description: "We plan and create digital campaigns that help the right people discover your brand. From campaign direction to channel-ready creative, each piece is developed around your audience and objectives.",
    features: ["Campaign planning", "Paid search and social creative", "Channel strategy", "Content calendars", "Campaign performance reviews"],
    imageUrl: "/images/services/growth-marketing.webp",
    workflowSteps: [
      { title: "Set the goal", desc: "We agree on the audience, message, channels, and campaign objective." },
      { title: "Plan the campaign", desc: "We develop the content direction, formats, and rollout plan." },
      { title: "Create and launch", desc: "We prepare campaign assets and help get them ready for each channel." },
      { title: "Review and refine", desc: "We look at the response and identify useful improvements." },
    ],
  },
  "social-media-content": {
    title: "Social Media & Content",
    subtitle: "A consistent voice and visual presence across your channels.",
    description: "We help brands plan and create useful, on-brand content for social media and digital channels. Together, we build a clear content direction that makes it easier to show up consistently.",
    features: ["Content direction and themes", "Social media graphics", "Short-form campaign concepts", "Editorial calendars", "Channel-ready asset packages"],
    imageUrl: "/images/services/content-creation.webp",
    workflowSteps: [
      { title: "Find your voice", desc: "We define the audience, tone, and themes that fit your brand." },
      { title: "Plan content", desc: "We organize ideas into a practical calendar for your channels." },
      { title: "Create assets", desc: "We make the graphics and content pieces for your plan." },
      { title: "Keep it consistent", desc: "We prepare reusable templates and guidance for future posts." },
    ],
  },
  seo: {
    title: "Search Engine Optimization",
    subtitle: "Make it easier for the right people to find you.",
    description: "We improve the foundations of your website and plan useful content around what your audience is searching for. Our focus is clear recommendations and steady, measurable progress.",
    features: ["Technical website review", "Search intent and keyword research", "On-page SEO recommendations", "Content structure and internal links", "Search performance reporting"],
    imageUrl: "/images/services/growth-marketing.webp",
    workflowSteps: [
      { title: "Review", desc: "We look at your website, content, and current search visibility." },
      { title: "Prioritize", desc: "We identify the technical and content changes with the clearest value." },
      { title: "Improve", desc: "We help implement on-page and technical recommendations." },
      { title: "Measure", desc: "We review search performance and agree on next steps." },
    ],
  },
  ecommerce: {
    title: "E-commerce Websites",
    subtitle: "Online stores that make browsing and buying feel simple.",
    description: "We design and develop thoughtful online stores that present your products clearly and work smoothly across devices. From store structure to product pages, we help create a shopping experience that feels right for your brand.",
    features: ["Store structure and navigation", "Product and category page design", "Responsive storefront development", "Checkout experience review", "Launch support"],
    imageUrl: "/images/services/web-development.webp",
    workflowSteps: [
      { title: "Understand the store", desc: "We review your products, audience, and current shopping journey." },
      { title: "Plan the experience", desc: "We organize categories, product pages, and key customer paths." },
      { title: "Design and develop", desc: "We create the storefront and prepare it for mobile and desktop." },
      { title: "Review and launch", desc: "We check the important details with you before launch." },
    ],
  },
  "google-ads": {
    title: "Google Ads",
    subtitle: "Search and performance campaigns built around real intent.",
    description: "We plan, create and manage Google Ads campaigns that put your business in front of people already searching for what you offer. From search ads to display and remarketing, the focus is on clear offers, useful landing pages and steady optimisation.",
    features: ["Search campaign strategy", "Keyword and audience research", "Ad copy and extensions", "Landing page guidance", "Conversion tracking and optimisation"],
    imageUrl: "/images/services/growth-marketing.webp",
    workflowSteps: [
      { title: "Set the objective", desc: "We define the leads, sales or enquiries the campaign needs to deliver." },
      { title: "Research intent", desc: "We map keywords, competitors and audiences around real search behaviour." },
      { title: "Build the campaign", desc: "We create the ad structure, copy, assets and tracking setup." },
      { title: "Optimise", desc: "We review performance and refine targeting, bids and creative over time." },
    ],
    faqs: [
      { q: "Do you manage the ad budget?", a: "We help plan and manage the campaign structure and ongoing optimisation. The advertising spend is paid directly to Google." },
      { q: "How quickly can a campaign go live?", a: "A focused search campaign can usually be prepared within a short planning and setup window once the offer and landing page are ready." },
    ],
  },
  "meta-ads": {
    title: "Meta Ads",
    subtitle: "Facebook and Instagram campaigns that turn attention into action.",
    description: "We create and manage Meta Ads campaigns for Facebook and Instagram, combining strong creative with focused audiences. Whether the goal is awareness, leads or sales, each campaign is built around a clear message and a measurable next step.",
    features: ["Facebook and Instagram campaign setup", "Audience and interest targeting", "Creative concepts and ad copy", "Retargeting campaigns", "Performance review and optimisation"],
    imageUrl: "/images/services/content-creation.webp",
    workflowSteps: [
      { title: "Understand the audience", desc: "We identify who the campaign needs to reach and what will make them act." },
      { title: "Create the creative", desc: "We develop the visuals, video and copy that carry the campaign message." },
      { title: "Launch and test", desc: "We set up the campaign, audiences and tracking, then begin testing." },
      { title: "Refine", desc: "We review results and improve the creative, targeting and offer." },
    ],
    faqs: [
      { q: "Do you create the ad creative too?", a: "Yes. We can develop the campaign concept, ad copy, graphics and short-form video needed for Facebook and Instagram." },
      { q: "Can you run retargeting campaigns?", a: "Yes. We can build retargeting audiences for people who have already interacted with your brand, website or content." },
    ],
  },
  "content-creation": {
    title: "Content Creation",
    subtitle: "Scroll-stopping content built around your brand.",
    description: "We create social-first content that helps brands communicate clearly and stay memorable. From short-form video to campaign visuals and content calendars, the work is shaped around your audience, your goals and the channels where it will appear.",
    features: ["Short-form video concepts", "Social media graphics", "Photo and video editing", "Content calendars", "Campaign content packages"],
    imageUrl: "/images/services/content-creation.webp",
    workflowSteps: [
      { title: "Find the story", desc: "We define the message, tone and content themes that fit your brand." },
      { title: "Plan the content", desc: "We organize ideas into a practical calendar for your channels." },
      { title: "Create and edit", desc: "We produce the video, graphics and copy for each content piece." },
      { title: "Prepare for publishing", desc: "We deliver channel-ready assets with guidance for rollout." },
    ],
    faqs: [
      { q: "What kind of content do you create?", a: "We create short-form video, social media graphics, campaign visuals, photo edits and supporting copy for digital channels." },
      { q: "Can you work with existing brand guidelines?", a: "Yes. We can create content within your existing visual identity or help refine the direction where needed." },
    ],
  },
  "electronic-billboards": {
    title: "Electronic Billboards",
    subtitle: "High-impact outdoor advertising for the moments people remember.",
    description: "We help plan and produce electronic billboard campaigns that put your brand in front of a local audience at scale. From large-format creative to campaign timing and placement guidance, the work is designed to be seen, understood and remembered.",
    features: ["Billboard campaign planning", "Large-format creative design", "Motion and static screen assets", "Placement and timing guidance", "Campaign rollout support"],
    imageUrl: "/images/services/growth-marketing.webp",
    workflowSteps: [
      { title: "Plan the campaign", desc: "We define the audience, locations, timing and campaign objective." },
      { title: "Design for the screen", desc: "We create bold, readable creative made for large-format digital displays." },
      { title: "Prepare the assets", desc: "We deliver the final motion or static files in the required specifications." },
      { title: "Launch and review", desc: "We support the rollout and review how the campaign is performing." },
    ],
    faqs: [
      { q: "Do you design for motion billboards?", a: "Yes. We can create both static and motion assets designed specifically for electronic billboard screens." },
      { q: "Can you help with placement?", a: "We can support campaign planning and help coordinate placement and timing with the relevant billboard partners." },
    ],
  },
};
