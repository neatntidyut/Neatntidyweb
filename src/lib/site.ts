export const site = {
  name: "Neat & Tidy",
  tagline: "Sparkling Homes, Stress-Free Lives",
  description:
    "Professional residential cleaning for busy families. We transform your space into a sanctuary so you can focus on what matters most.",
  badge: "LOCAL EXPERTS IN CLEANLINESS",
  phone: "(555) 123-4567",
  email: "hello@neatandtidy.com",
  serviceArea: "Greater Metro Area",
  rating: "4.9/5",
  ratingLabel: "Average Rating",
  mission:
    "We believe everyone deserves a clean, healthy home. Neat & Tidy delivers reliable, eco-friendly cleaning with a satisfaction guarantee.",
  testimonial: {
    quote:
      "Neat & Tidy transformed our home before a big family gathering. Professional, thorough, and worth every penny!",
    author: "Sarah M., Happy Customer",
  },
  nav: [
    { label: "Services", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Results", href: "#results" },
  ],
  trustItems: [
    { label: "Licensed & Insured", icon: "shield" as const },
    { label: "Satisfaction Guaranteed", icon: "smile" as const },
    { label: "Eco-Friendly Products", icon: "leaf" as const },
  ],
  services: [
    {
      id: "residential",
      title: "Residential Cleaning",
      description:
        "Regular upkeep for kitchens, bathrooms, bedrooms, and living areas. Keep your home consistently fresh.",
      image: "/services/residential.jpg",
      cta: "Learn More",
      layout: "horizontal" as const,
    },
    {
      id: "deep-clean",
      title: "Deep Clean",
      description:
        "Top-to-bottom detail for baseboards, appliances, fixtures, and hard-to-reach spots. Perfect for seasonal refreshes.",
      image: "/services/deep-clean.jpg",
      cta: "Explore",
      layout: "vertical" as const,
    },
    {
      id: "move",
      title: "Move-In / Move-Out",
      description:
        "Empty-home cleaning for landlords, renters, and new homeowners. We follow a detailed checklist so nothing is missed.",
      image: "/services/move.jpg",
      cta: "View Checklist",
      layout: "wide" as const,
    },
  ],
  serviceTypes: [
    "Residential Cleaning",
    "Deep Clean",
    "Move-In / Move-Out",
    "One-Time Clean",
    "Other",
  ],
  steps: [
    {
      title: "Book",
      description:
        "Tell us about your home and pick a time online. We'll confirm your appointment within one business day.",
      icon: "calendar" as const,
    },
    {
      title: "Clean",
      description:
        "Our background-checked team arrives on time with eco-friendly supplies and a detailed cleaning plan.",
      icon: "vacuum" as const,
    },
    {
      title: "Relax",
      description:
        "Come home to a spotless space. Not satisfied? We'll make it right with our satisfaction guarantee.",
      icon: "sparkle" as const,
    },
  ],
  beforeAfter: [
    {
      id: "kitchen",
      caption: "Kitchen — grease and grime removed from counters and backsplash",
      before: "/before-after/kitchen-before.jpg",
      after: "/before-after/kitchen-after.jpg",
    },
    {
      id: "bathroom",
      caption: "Bathroom — soap scum and hard water stains eliminated",
      before: "/before-after/bathroom-before.jpg",
      after: "/before-after/bathroom-after.jpg",
    },
    {
      id: "living",
      caption: "Living room — dust-free surfaces and refreshed upholstery",
      before: "/before-after/living-before.jpg",
      after: "/before-after/living-after.jpg",
    },
  ],
  bookingBenefits: [
    "Background-checked cleaners",
    "No hidden fees",
    "24/7 Customer support",
  ],
  footer: {
    company: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Careers", href: "#" },
    ],
    support: [
      { label: "Contact Us", href: "#book" },
      { label: "FAQ", href: "#" },
      { label: "Help Center", href: "#" },
    ],
  },
};
