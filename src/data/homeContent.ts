export interface HomePossibilityItem {
  title: string;
  image: string;
  alt: string;
  indexLabel: string;
}

export interface HomeCorePillar {
  title: string;
  items: string[];
  accentLabel: string;
}

export const HOME_HERO = {
  heading: "Welcome to Pinnacle Arc's AI Consulting Services",
  subHeading:
    "At Pinnacle Arc, we are at the forefront of the AI revolution, offering cutting-edge consulting services to help your business harness the power of artificial intelligence.",
  info: "Our expertise bridges the gap between technology and business, enabling you to unlock new levels of efficiency, innovation, and growth.",
  image: "/images/home/hero-ai-ops.jpg",
  imageAlt:
    "Enterprise software engineers collaborating on AI operations and business workflow analytics in a modern glass office",
};

export const HOME_FUTURE_POSSIBILITIES = {
  heading: "Future Possibilities Driven by AI.",
  items: [
    {
      indexLabel: "01",
      title: "Machine Learning in Healthcare Diagnostics",
      image: "/images/home/poss-healthcare.jpg",
      alt: "Medical specialist and researcher examining digital diagnostic imaging on a dark-bezel monitor in a modern hospital lab",
    },
    {
      indexLabel: "02",
      title: "Personalized Education through AI",
      image: "/images/home/poss-education.jpg",
      alt: "Instructor and student using an adaptive learning tablet and laptop in a bright architectural library",
    },
    {
      indexLabel: "03",
      title: "Cybersecurity Through AI Threat Detection",
      image: "/images/home/poss-cyber.svg",
      alt: "Cybersecurity analyst monitoring network visualizations in a calm deep-navy security operations center",
    },
    {
      indexLabel: "04",
      title: "Generative AI for Creative Industries",
      image: "/images/home/poss-generative.svg",
      alt: "Creative director and designer reviewing abstract architectural 3D concepts on a studio display",
    },
  ] as HomePossibilityItem[],
};

export const HOME_WHY_AI = {
  upperTitle: "Pinnacle Arc AI Advantage",
  heading: "Why AI with Pinnacle Arc?",
  description:
    "In today's fast-paced digital landscape, AI is not just a luxury—it's a necessity. Whether you want to automate routine tasks, enhance customer experiences, or gain deeper insights from your data, our AI solutions are tailored to meet your needs. Our seasoned experts work closely with you to identify opportunities, implement advanced AI technologies, and ensure seamless integration into your existing systems. The time to embrace AI is now, and we are here to guide you through the process.",
  image: "/images/home/why-ai-visual.jpg",
  imageAlt:
    "Senior technology consultants and business leaders reviewing an AI implementation roadmap in a glass conference room",
};

export const HOME_SERVICES_INCLUDE = {
  heading: "Our AI Consulting Services Include",
  services: [
    "AI Product Development",
    "Generative AI Development Services",
    "AI Agent Development",
    "Image-Based AI Solutions",
    "AI Consulting Services",
    "Custom AI & ML Development",
    "AIOps",
    "AI Security",
  ],
};

export const HOME_AI_STRATEGY = {
  upperTitle: "AI Made Simple",
  heading: "AI Strategy Development",
  description:
    "We collaborate with your team to design a comprehensive AI strategy aligned with your business goals, ensuring maximum ROI and sustainable growth.",
  image: "/images/home/strategy-visual.jpg",
  imageAlt:
    "Minimalist executive workspace with a dark-navy tablet, laptop, and architectural notebook representing AI strategy planning",
};

export const HOME_DIGITAL_ENGINEERING = {
  upperTitle: "Digital Revolution",
  heading: "Digital Product Engineering",
  description:
    "In today's fast-paced, technology-driven world, digital product engineering is an innovation that transforms how companies design, develop, and deliver products. It is a process that combines cutting-edge technology, agile methodologies, and user-centered design principles to create digital products and exceed customer expectations.",
  image: "/images/home/engineering-visual.jpg",
  imageAlt:
    "Software engineers collaborating at dual ultrawide monitors showing system architecture diagrams in a modern engineering lab",
};

export const HOME_CORE_SERVICES = {
  upperTitle: "Our Core Services:",
  heading: "Future-Ready with Pinnacle Arc",
  tagline:
    "With Pinnacle Arc, you’re not just implementing AI—you’re building a future-ready organization on intelligence, agility, and continuous growth.",
  pillars: [
    {
      accentLabel: "01",
      title: "Your success is our success!",
      items: ["Shared Goals", "Long-Term Partnership", "Dedicated Support"],
    },
    {
      accentLabel: "02",
      title: "To Meet The Needs Of Businesses And users",
      items: [
        "Planning",
        "Designing",
        "Coding",
        "Testing",
        "Maintaining Websites",
      ],
    },
    {
      accentLabel: "03",
      title: "We Help you Identify Tasks That Are Ripe For",
      items: ["AI Automation", "Increasing Efficiency", "Reducing Costs"],
    },
    {
      accentLabel: "04",
      title: "Our Predictive Models Help you",
      items: [
        "Anticipate Trends",
        "Optimize Operations",
        "Informed Decisions",
      ],
    },
  ] as HomeCorePillar[],
};

export const HOME_PARTNER = {
  heading: "Partner with Us for AI Excellence",
  description:
    "At Pinnacle Arc, we believe in AI's transformative power. Our mission is not just to provide services but to empower your business. We are committed to helping you unlock the full potential of your scope. Your success is our success.",
};
