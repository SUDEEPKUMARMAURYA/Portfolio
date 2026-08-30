import { BsWhatsapp } from "react-icons/bs";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export const heroData = {
  greeting: "Hello, I'm",
  name: "Sudeep Kumar Maurya",
  role: [
    "Software Developer",
    "Front-End Developer",
    "React Js Developer",
    "Back-End Developer",
    "MERN Stack Developer",
  ],
  description:
    "I build scalable, high-performance web applications with a strong focus on clean architecture, maintainable code, and exceptional user experiences. I enjoy transforming complex ideas into intuitive, reliable, and impactful digital solutions that deliver real value.",

  primaryButton: {
    label: "View My Work",
    href: "#projects",
  },

  secondaryButton: {
    label: "Download Resume",
    href: "/resume/resume.pdf",
  },

  socialConnect: [
    { label: "Linkedin",
      link: "https://www.linkedin.com/in/sudeep-kumar-maurya-2a75322b8/",
      icon: <FaLinkedin />,
    },
    {
      label: "GitHub",
      link: "https://github.com/SUDEEPKUMARMAURYA?tab=repositories",
      icon: <FaGithub />,
    },
    { label: "Mail", link: "mailto:sudeepkumarmaurya02@gmail.com", icon: <MdEmail /> },
    { label: "Whatsapp",
      link: `https://wa.me/919125310424?text=${encodeURIComponent("Hi Sudeep, I came across your portfolio and would like to discuss a potential opportunity with you.")}`,
      icon: <BsWhatsapp />,
    },
  ],

  stats: [
    {
      value: "1.5+",
      label: "Years Experience",
    },
    {
      value: "2+",
      label: "Projects Built",
    },
    {
      value: "10+",
      label: "Technologies",
    },
  ],
};
