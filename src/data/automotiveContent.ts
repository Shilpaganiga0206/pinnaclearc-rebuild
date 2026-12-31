export interface AutomotivePillar {
  title: string;
  description: string;
}

export interface ExploreCard {
  title: string;
  description: string;
  icon: string;
  delay: number;
}

export const AUTOMOTIVE_META = {
  title: "Driving Innovation in Automotive | Pinnacle Arc",
  description:
    "Pinnacle Arc Automotive Technology Consulting Services offer specialized expertise to drive innovation and efficiency in the automotive industry and technology.",
  keywords: [
    "smart manufacturing",
    "automotive innovation",
    "automotive technology consulting",
    "automotive industry",
    "electric mobility",
  ],
};

export const AUTOMOTIVE_HERO = {
  heading: "Automotive",
  subHeading:
    "At Pinnacle Arc, we are at the forefront of this transformation, providing cutting-edge software solutions that empower automotive companies to innovate, optimize operations, and deliver exceptional products and services in a rapidly evolving market.",
  waveShape: "/assets/images/shape/48.svg",
};

export const DRIVING_INNOVATION = {
  headingHighlight: "Driving Innovation",
  headingRest: "in Automotive",
  description:
    "Innovation is the engine of the automotive industry, and our software solutions are designed to fuel it. From autonomous vehicles to electric mobility, we provide the digital infrastructure that automotive companies need to develop and bring groundbreaking technologies to market. Our advanced analytics, AI-driven modeling, and simulation tools allow automakers to accelerate research and development, reduce time-to-market, and stay ahead of the competition.",
  image: "/images/industries/auto-innovation.svg",
  imageAlt: "Connected electric and autonomous vehicle architecture with sensor sweep visualization",
  pillars: [
    {
      title: "Streamlining Manufacturing and Supply Chain",
      description:
        "Our solutions help automotive manufacturers streamline production and optimize their supply chains in an industry where precision and efficiency are paramount. We offer end-to-end visibility and control over every aspect of manufacturing, from inventory management and production planning to quality control and logistics. Integrating IoT-enabled devices, real-time data analytics, and automation enables manufacturers to enhance productivity, reduce waste, and respond quickly to market demands.",
    },
    {
      title: "Enhancing Customer Experience",
      description:
        "Today’s automotive customers expect more than a vehicle—they seek a personalized, connected, and seamless experience. Our software solutions empower automotive companies to deliver on these expectations through customer relationship management (CRM) systems, connected vehicle platforms, and digital engagement tools. By harnessing the power of data, we help automakers and dealerships understand customer preferences, predict needs, and offer tailored services that enhance loyalty and satisfaction.",
    },
    {
      title: "Supporting the Shift to Electric Vehicles",
      description:
        "The future of automotive is electric and autonomous, and we are committed to supporting this transition. Our software solutions enable automotive companies to manage the complexities of electric vehicle (EV) production, from battery management systems to energy optimization. We provide advanced algorithms, sensor integration, and real-time processing capabilities for autonomous vehicles to ensure safety and reliability. Our tools also support the development of intelligent infrastructure and vehicle-to-everything (V2X) communication, laying the groundwork for the next generation of mobility.",
    },
  ] as AutomotivePillar[],
};

export const EXPLORE_AUTOMOTIVE = {
  heading: "Explore Automotive",
  subText:
    "Discover the latest innovations and technologies driving the future of the automotive industry",
  bgShape: "/assets/images/shape/bg4.svg",
  cards: [
    {
      title: "Ensuring Compliance and Sustainability",
      description:
        "The automotive industry is under increasing pressure to meet stringent environmental regulations and adopt sustainable practices. Our solutions help companies navigate this landscape by providing tools for emissions tracking, energy management, and sustainability reporting. We also support implementing circular economy principles, enabling manufacturers to reduce their environmental footprint through recycling, remanufacturing, and sustainable materials sourcing.",
      icon: "/assets/images/icon/ens.png",
      delay: 0,
    },
    {
      title: "Optimizing Aftermarket Services",
      description:
        "The aftermarket is a critical automotive industry component, and our software solutions help companies maximize its potential. We provide tools for inventory management, service scheduling, and customer engagement, ensuring that parts suppliers, service centers, and dealerships can deliver efficient and timely services. Our solutions also enable predictive maintenance and remote diagnostics, helping to extend the life of vehicles and improve customer satisfaction.",
      icon: "/assets/images/icon/auto_5.svg",
      delay: 100,
    },
    {
      title: "Empowering Data-Driven Decisions",
      description:
        "Data is a crucial asset in the fast-paced automotive industry. Our software harnesses the power of big data and AI to provide automotive companies with actionable insights into market trends, customer behavior, and operational performance. Turning data into strategic intelligence, we help companies make informed decisions that drive innovation, reduce costs, and enhance competitiveness.",
      icon: "/assets/images/icon/auto_6.svg",
      delay: 200,
    },
    {
      title: "Customization and Scalability for a Dynamic Industry",
      description:
        "The automotive industry is diverse and dynamic, with companies ranging from global automakers to specialized component suppliers. Our businesses of all sizes tailor them to their specific needs. Whether you’re looking to digitize your supply chain, develop connected car features, or implement advanced manufacturing technologies, our solutions grow with your business, adapting to new challenges and opportunities.",
      icon: "/assets/images/icon/auto_4.svg",
      delay: 0,
    },
  ] as ExploreCard[],
};

export const FUTURE_MOBILITY = {
  eyebrow: "Why us?",
  heading: "Driving the Future of Mobility",
  description:
    "At Pinnacle Arc, we are not just responding to the changes in the automotive industry—we are helping to shape them. By providing the technologies that drive innovation, enhance efficiency, and support sustainability, we empower automotive companies to lead in a new era of mobility.",
  checkIcon: "/assets/images/icon/177.svg",
  bullets: [
    "Future of the automotive industry",
    "Creating more innovative, safer, and more sustainable vehicles",
  ],
  image: "/images/industries/auto-mobility.svg",
  imageAlt: "Vehicle-to-everything connected mobility network radiating around an electric energy hub",
};
