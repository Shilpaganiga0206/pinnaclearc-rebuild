export interface NavDropdownItem {
  label: string;
  href?: string;
}

export interface NavItem {
  label: string;
  href?: string;
  dropdown?: NavDropdownItem[];
}

export interface FooterColumn {
  title: string;
  links: { label: string; href?: string }[];
}

export const SITE_META = {
  title: "Welcome To AI Technology Services Consulting | Pinnacle Arc",
  description:
    "Pinnacle Arc offers expert technology consulting AI, driving innovation and efficiency for businesses with tailored IT strategy, cloud, and security solutions.",
  logo: "/assets/images/logo/95.png",
  favicon: "/assets/images/logo/fav.png",
  copyright: "Copyright © 2025 | Pinnacle Arc | All Rights Reserved",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us" },
  {
    label: "Services",
    dropdown: [
      { label: "AI Product Development", href: "/ai-product-development" },
      {
        label: "Generative AI Development Services",
        href: "/generative-ai-development-services",
      },
      { label: "AI Agent Development", href: "/ai-agent-development" },
      {
        label: "Image-Based AI Solutions",
        href: "/image-based-ai-solutions",
      },
      { label: "AI Consulting Services", href: "/ai-consulting-services" },
      {
        label: "Custom AI & ML Development",
        href: "/custom-ai-ml-development",
      },
      { label: "AIOps", href: "/aiops" },
      { label: "AI Security", href: "/ai-security" },
    ],
  },
  {
    label: "Industries",
    dropdown: [
      { label: "Manufacturing", href: "/manufacturing" },
      { label: "Automotive", href: "/automotive" },
      { label: "Healthcare", href: "/healthcare" },
      { label: "Education & E-learning", href: "/edu-learning" },
      { label: "Technology", href: "/technology" },
    ],
  },
  {
    label: "Careers",
    dropdown: [{ label: "Job Openings" }],
  },
  { label: "Contact Us" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Manufacturing", href: "/manufacturing" },
      { label: "Automotive", href: "/automotive" },
      { label: "Healthcare", href: "/healthcare" },
      { label: "Education", href: "/edu-learning" },
      { label: "Technology", href: "/technology" },
    ],
  },
  {
    title: "Career",
    links: [
      { label: "Job Openings" },
      { label: "About Us" },
      { label: "Contact Us" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & conditions" },
      { label: "Privacy policy" },
      { label: "Refund Policy" },
      { label: "Cookies Policy" },
      { label: "Accessibility Policy" },
    ],
  },
];

export const CONTACT_INFO = {
  title: "Contact Info",
  address: "400 S 4th Street, 3rd Floor, Las Vegas Nevada - 89101",
  email: "admin@pinnaclearc.com",
  phoneDisplay: "+1 (702) 760 2616",
  phoneHref: "tel:+17027602616",
};
