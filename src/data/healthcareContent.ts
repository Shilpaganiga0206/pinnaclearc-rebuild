import type { IndustryCard, IndustryFeatureBlock } from "@/types/industry";

export const HEALTHCARE_META = {
  title: "Pinnacle Arc | Adapting Healthcare Innovation",
  description:
    "Pinnacle Arc Healthcare Innovation empowers healthcare providers with cutting-edge solutions to improve patient outcomes and enhance digital transformation.",
  keywords: [
    "telemedicine",
    "healthcare innovation",
    "digital health record",
    "telemedicine services",
    "patient care technology",
  ],
};

export const HEALTHCARE_HERO = {
  heading: "Healthcare",
  subHeading:
    "At Pinnacle Arc, we are dedicated to empowering healthcare providers with innovative software that enhances the quality of care, improves operational efficiency, and ensures patient safety. Our commitment to the healthcare sector is driven by a deep understanding of its unique challenges and a passion for positively impacting patient outcomes.",
  backgroundImage: "/assets/images/shape/bg3.svg",
};

export const HEALTHCARE_INNOVATION = {
  heading: "Adapting Healthcare Innovation.",
  cards: [
    {
      title: "Streamlined Operations for Better Care",
      description:
        "Efficiency is critical in healthcare, where time saved can mean lives saved. Our software automates and streamlines essential administrative and clinical processes, reducing the burden on healthcare professionals and allowing them to focus on what truly matters—caring for patients. From appointment scheduling and patient records management to billing and compliance, our solutions ensure that healthcare operations run smoothly, minimizing errors and optimizing resource allocation.",
      icon: "/assets/images/icon/health_7.svg",
      iconBg: "#FFF8E0",
      delay: 200,
    },
    {
      title: "Transforming Patient Care",
      description:
        "Our healthcare solutions are designed to place the patient at the heart of everything. We enable healthcare providers to deliver personalized and predictive care. Whether through more innovative diagnostics, tailored treatment plans, or proactive health management, our solutions empower clinicians and the overall care experience.",
      icon: "/assets/images/icon/health_6.svg",
      iconBg: "#F7EDFF",
      delay: 100,
    },
    {
      title: "Ensuring Security and Compliance",
      description:
        "Our solutions are built with security at their core, adhering to the strictest data protection and privacy standards, including HIPAA and GDPR. We provide robust tools for data encryption, ensuring that patient information remains confidential and secure. Additionally, our software is designed to help healthcare organizations navigate the complex regulatory environment easily, maintaining compliance while focusing on patient care.",
      icon: "/assets/images/icon/health_9.svg",
      iconBg: "#FFEBDB",
      delay: 0,
    },
    {
      title: "Empowering Healthcare Through Data",
      description:
        "Data has the power to transform healthcare. Our software harnesses the potential of big data and analytics, providing healthcare providers with deep insights into patient populations, treatment effectiveness, and operational efficiency. By turning data into actionable intelligence, we help healthcare organizations make evidence-based decisions, improve care delivery, and continuously improve patient outcomes.",
      icon: "/assets/images/icon/health_10.svg",
      iconBg: "#E0F8F8",
      delay: 100,
      titleSize: "text-[22px]",
    },
    {
      title: "Bridging the Gap with Telehealth",
      description:
        "Our telehealth solutions offer a vital bridge between providers and patients. Our platforms facilitate virtual consultations, remote monitoring, and patient engagement, ensuring that high-quality care is accessible regardless of location. By integrating seamlessly with existing healthcare systems, our telehealth solutions support continuity of care and help healthcare providers meet patients' needs in a rapidly changing environment.",
      icon: "/assets/images/icon/health_12.svg",
      iconBg: "#ECF1FF",
      delay: 200,
      titleSize: "text-[22px]",
    },
  ] as IndustryCard[],
};

export const HEALTHCARE_FEATURE_BLOCKS: IndustryFeatureBlock[] = [
  {
    heading: "Patient Engagement and Empowerment",
    description:
      "Engaged patients are key to successful healthcare outcomes. Our software solutions include intuitive patient portals and mobile applications that empower patients to participate actively in their health journey. With easy access to medical records, scheduling, and personalized health insights, patients are better informed and more motivated to adhere to treatment plans, improving health outcomes and satisfaction.",
    image: "/images/industries/hc-engagement.svg",
    alt: "Digital patient portal displaying care timeline and real-time health analytics",
  },
  {
    heading: "Innovation That Drives Healthcare Forward",
    description:
      "Healthcare thrives on innovation, and we are committed to driving it forward. Our solutions integrate the latest technological advancements, from AI-driven diagnostics to IoT-enabled medical devices, helping healthcare providers stay at the forefront of medical science. By enabling the adoption of new technologies, we help organizations enhance their care offerings, streamline operations, and improve patient outcomes.",
    image: "/images/home/poss-healthcare.jpg",
    alt: "Medical specialist and researcher examining digital diagnostic imaging on a dark-bezel monitor in a modern hospital lab",
  },
];

export const HEALTHCARE_BANNER = {
  heading:
    "We empower exceptional care by helping organizations overcome challenges",
};
