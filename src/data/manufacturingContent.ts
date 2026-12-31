import type { IndustryCard, IndustryFeatureBlock } from "@/types/industry";

export const MANUFACTURING_META = {
  title: "Welcome To Manufacturing Consulting Services | Pinnacle Arc",
  description:
    "Pinnacle Arc Manufacturing Technology Consulting Services provides expert guidance to help manufacturers optimize their operations and adopt cutting-edge technologies.",
  keywords: [
    "manufacturing technology consulting",
    "process optimization",
    "digital transformation",
    "manufacturing in erp",
    "workflow streamlining",
  ],
};

export const MANUFACTURING_HERO = {
  heading: "Manufacturing",
  subHeading:
    "At Pinnacle Arc, we understand the complexities and challenges the manufacturing industry faces in today’s fast-paced and competitive environment. Our comprehensive software solutions are designed to help manufacturers optimize every aspect of their operations, from production to supply chain management, ensuring efficiency, quality, and cost-effectiveness.",
  backgroundImage: "/assets/images/shape/bg3.svg",
};

export const MANUFACTURING_EFFICIENCY = {
  heading: "Manufacturing Efficiency Unleashed.",
  cards: [
    {
      title: "Production Optimization",
      description:
        "We provide advanced production management tools that enable manufacturers to monitor and control every stage of the production process. Our solutions facilitate real-time tracking of materials, machinery, and labor, ensuring production lines operate efficiently. Integrating automation and AI-driven analytics, we help manufacturers reduce downtime, minimize waste, and achieve consistent product quality.",
      icon: "/assets/images/icon/pro_opt.svg",
      iconBg: "#F7EDFF",
      delay: 100,
    },
    {
      title: "Supply Chain Management",
      description:
        "Our software solutions offer end-to-end visibility across the entire supply chain, enabling manufacturers to manage inventory, track shipments, and collaborate with suppliers in real-time. With our tools, you can anticipate demand fluctuations, optimize inventory levels, and ensure timely product delivery, reducing the risk of stockouts or overstocking.",
      icon: "/assets/images/icon/supp_chain.svg",
      iconBg: "#FFF8E0",
      delay: 200,
    },
    {
      title: "Quality Control",
      description:
        "Maintaining high-quality standards is essential in manufacturing. Our quality management systems (QMS) are designed to meet industry standards and customer expectations. Through automated inspections, data-driven analytics, and robust reporting features, our solutions help you identify and address quality issues early, preventing defects and ensuring compliance with regulatory requirements.",
      icon: "/assets/images/icon/quality.svg",
      iconBg: "#FFEBDB",
      delay: 0,
    },
    {
      title: "Data-Driven Decision Making",
      description:
        "Data is a powerful asset in the manufacturing sector. Our software solutions harness the power of big data and analytics, providing manufacturers with actionable insights into their operations. Analyzing production data, machine performance, market trends, and efficiency reduce costs and increase profitability.",
      icon: "/assets/images/icon/data_driven.svg",
      iconBg: "#E0F8F8",
      delay: 100,
      titleSize: "text-[22px]",
    },
    {
      title: "Sustainability and Compliance",
      description:
        "Our solutions support green manufacturing practices by helping companies monitor and reduce environmental impact. From energy management to waste reduction, our software ensures that your operations align with sustainability goals while maintaining compliance with industry regulations.",
      icon: "/assets/images/icon/sus_comp.svg",
      iconBg: "#ECF1FF",
      delay: 200,
      titleSize: "text-[22px]",
    },
  ] as IndustryCard[],
};

export const MANUFACTURING_FEATURE_BLOCKS: IndustryFeatureBlock[] = [
  {
    heading: "Customization and Scalability",
    description:
      "Manufacturing is not a one-size-fits-all industry; we understand the need for customizable solutions. whether you’re a small manufacturer or a global enterprise. With scalable features, our solutions grow with your business, ensuring your software infrastructure evolves as your operations expand.",
    image: "/images/industries/mfg-scalability.svg",
    alt: "Modular manufacturing systems scaling with enterprise production operations",
  },
  {
    heading: "Innovation and Competitiveness",
    description:
      "In an industry where innovation is key to staying ahead, our software solutions provide manufacturers with the tools they need to innovate and maintain a competitive edge. From adopting new manufacturing technologies to improving product design and development, we support your efforts to lead the market with cutting-edge solutions.",
    image: "/images/industries/mfg-innovation.svg",
    alt: "Manufacturing operations telemetry dashboard displaying production optimization metrics",
  },
];

export const MANUFACTURING_BANNER = {
  heading:
    "We are committed to empowering manufacturers with the technology & tools for your goals",
  shapeRight: "/assets/images/shape/210.svg",
  shapeLeft: "/assets/images/shape/211.svg",
};
