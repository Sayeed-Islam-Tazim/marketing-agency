import {
  Megaphone,
  Target,
  Search,
  Palette,
  Code2,
  BarChart3,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { FaLinkedinIn, FaFacebook, FaInstagram } from "react-icons/fa6";
import {  } from "react-icons/fa6";
import {  } from "react-icons/fa6";

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const valuePropositions = [
  {
    icon: Target,
    title: "Purpose-Driven",
    description: "Every strategy starts with your business objectives.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description: "Ideas and experiences that make your brand memorable.",
  },
  {
    icon: TrendingUp,
    title: "Growth-Focused",
    description: "Continuous improvement through data and insights.",
  },
];

export const services = [
  {
    number: "01",
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Build brand awareness and connect with your ideal audience through data-driven marketing strategies.",
    tags: ["Social Media", "Campaign Strategy", "Content Marketing"],
  },
  {
    number: "02",
    icon: Target,
    title: "Paid Advertising",
    description:
      "Turn advertising budgets into measurable business results with targeted, optimized campaigns.",
    tags: ["Meta Ads", "Google Ads", "Conversion Optimization"],
  },
  {
    number: "03",
    icon: Search,
    title: "SEO & Growth",
    description:
      "Improve search visibility, attract qualified traffic, and build sustainable organic growth.",
    tags: ["Technical SEO", "Keyword Research", "On-page SEO"],
  },
  {
    number: "04",
    icon: Palette,
    title: "Brand Identity",
    description:
      "Create a consistent and memorable brand identity that makes your business stand out.",
    tags: ["Brand Strategy", "Creative Design", "Visual Identity"],
  },
  {
    number: "05",
    icon: Code2,
    title: "Web Development",
    description:
      "Create modern, responsive websites designed to communicate value and convert visitors.",
    tags: ["Business Websites", "Landing Pages", "UI/UX"],
  },
  {
    number: "06",
    icon: BarChart3,
    title: "Analytics & Strategy",
    description:
      "Understand what is working, uncover opportunities, and make smarter marketing decisions.",
    tags: ["GA4", "Performance Reports", "Growth Strategy"],
  },
];

export const projects = [
  {
    number: "01",
    category: "Brand Strategy & Digital Marketing",
    title: "Building a stronger digital presence",
    description:
      "A strategic approach to improving brand visibility, audience engagement, and digital positioning.",
    background: "bg-[#E9F1FF]",
    accent: "bg-green-800",
  },
  {
    number: "02",
    category: "Web Design & Development",
    title: "A modern experience that converts",
    description:
      "A clean and responsive digital experience focused on usability, credibility, and business growth.",
    background: "bg-[#F2F0FF]",
    accent: "bg-violet-600",
  },
  {
    number: "03",
    category: "Marketing & Performance",
    title: "Turning insights into opportunities",
    description:
      "A performance-focused marketing concept built around audience research and measurable outcomes.",
    background: "bg-[#FFF5EB]",
    accent: "bg-orange-400",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, audience, goals, and current challenges.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We create a tailored roadmap with clear priorities and measurable objectives.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "We bring the strategy to life through creative work and focused execution.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "We analyze performance, refine our approach, and continuously improve.",
  },
];

export const aboutBenefits = [
  "Strategies aligned with your business goals",
  "Creative solutions backed by data",
  "Transparent communication and reporting",
  "A focus on measurable business outcomes",
];

export const socialLinks = [
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/",
    label: "LinkedIn",
  },
  {
    icon: FaFacebook,
    href: "https://www.facebook.com/",
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/",
    label: "Instagram",
  },
];