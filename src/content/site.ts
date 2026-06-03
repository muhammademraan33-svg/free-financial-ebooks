export const site = {
  name: "Grow · Prosper Financial Services",
  shortName: "Grow · Prosper",
  siteUrl: "https://growprosper.com.au",

  seo: {
    title: "Free Financial eBooks | Grow · Prosper Financial Services",
    description:
      "Join thousands of Australians receiving practical financial guidance, expert insights, and exclusive free eBooks delivered to your inbox.",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Resources", href: "/resources" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  clientPortal: {
    label: "Client Portal",
    href: "/client-portal",
  },

  hero: {
    badge: "Exclusive Free Resources",
    headlineLine1: "Practical Financial Guidance.",
    headlineLine2: "Delivered to Your Inbox.",
    subheadline:
      "Join thousands of Australians who receive expert financial insights, actionable strategies, and exclusive resources — straight to your inbox.",
    features: [
      {
        id: "insights",
        title: "Expert Insights & Strategies",
        description:
          "Actionable tips on investing, superannuation, tax planning, and wealth creation from experienced advisers.",
        mobileLabel: "Expert Insights",
      },
      {
        id: "resources",
        title: "Exclusive Free Resources",
        description:
          "Instant access to our library of professional eBooks — practical guides written for everyday Australians.",
        mobileLabel: "Free Resources",
      },
      {
        id: "privacy",
        title: "No Spam. Unsubscribe Anytime.",
        description:
          "We respect your privacy. One-click unsubscribe in every email. Your information is never shared.",
        mobileLabel: "No Spam",
      },
    ],
  },

  form: {
    title: "Get Your Free eBooks",
    hint: "Fill in your details below and we'll send your free eBooks instantly.",
    firstName: "First Name",
    lastName: "Last Name",
    email: "Email Address",
    interestLabel: "I'm interested in...",
    interestOptions: [
      { value: "", label: "Select an option" },
      { value: "superannuation", label: "Superannuation" },
      { value: "wealth", label: "Wealth Creation" },
      { value: "tax", label: "Tax Planning" },
      { value: "estate", label: "Estate Planning" },
      { value: "general", label: "General Financial Advice" },
    ],
    cta: "Yes! Send My Free eBooks",
    security: "Your information is 100% secure and will never be shared.",
  },

  ebooks: {
    title: "Your Free eBooks (Instant Access)",
    items: [
      {
        slug: "superannuation-made-simple",
        title: "Superannuation Made Simple",
        image: "/ebooks/superannuation-made-simple.png",
      },
      {
        slug: "grow-your-wealth",
        title: "5 Strategies to Grow Your Wealth",
        image: "/ebooks/grow-your-wealth.png",
      },
      {
        slug: "tax-saving-strategies",
        title: "Tax Saving Strategies for Australians",
        image: "/ebooks/tax-saving-strategies.png",
      },
      {
        slug: "estate-planning-essentials",
        title: "Estate Planning Essentials",
        image: "/ebooks/estate-planning-essentials.png",
      },
    ],
  },

  trust: [
    {
      id: "audience",
      stat: "10,000+",
      label: "Australians trust our guidance",
    },
    {
      id: "experience",
      stat: "20+ Years",
      label: "Experience in financial services",
    },
    {
      id: "satisfaction",
      stat: "5-star",
      label: "client satisfaction",
    },
    {
      id: "reach",
      stat: "Australia Wide",
      label: "Trusted by clients across the country",
    },
  ],
} as const;
