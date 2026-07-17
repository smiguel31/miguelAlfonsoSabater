import { Experience, GraphicDesignProject, WebProject, Certification, SkillCategory } from "./types";

// Import local Trucell Graphic Design showcase assets
import img3cx1 from "@/assets/GraphicDesign/Trucell/3cx/3CX p1.png";
import img3cx2 from "@/assets/GraphicDesign/Trucell/3cx/3CX p2.png";
import img3cx3 from "@/assets/GraphicDesign/Trucell/3cx/3CX p3.jpg";

import imgHP1 from "@/assets/GraphicDesign/Trucell/HP/HP1st.jpg";
import imgHP2 from "@/assets/GraphicDesign/Trucell/HP/HP2nd.jpg";
import imgHP3 from "@/assets/GraphicDesign/Trucell/HP/HP3RD.jpg";

import imgLG1 from "@/assets/GraphicDesign/Trucell/LG/diagnostic monitor.jpg";

import imgPC1 from "@/assets/GraphicDesign/Trucell/PC MegaMart/PCMEGAMART.gif";
import imgPC2 from "@/assets/GraphicDesign/Trucell/PC MegaMart/PCMEGAMART2.gif";
import imgPC3 from "@/assets/GraphicDesign/Trucell/PC MegaMart/PCMEGAMART3.gif";
import imgPC4 from "@/assets/GraphicDesign/Trucell/PC MegaMart/desk_optimized.webp";
import imgPC5 from "@/assets/GraphicDesign/Trucell/PC MegaMart/lap_optimized.webp";
import imgPC6 from "@/assets/GraphicDesign/Trucell/PC MegaMart/mon_optimized.webp";

import imgRipple1 from "@/assets/GraphicDesign/Trucell/Ripple Networks/Australias newest.jpg";
import imgRipple2 from "@/assets/GraphicDesign/Trucell/Ripple Networks/Dropped Calls.jpg";
import imgRipple3 from "@/assets/GraphicDesign/Trucell/Ripple Networks/Fiber optic.jpg";
import imgRipple4 from "@/assets/GraphicDesign/Trucell/Ripple Networks/No more Interruptions.jpg";
import imgRipple5 from "@/assets/GraphicDesign/Trucell/Ripple Networks/RIPPLE 2GBPS.jpg";
import imgRipple6 from "@/assets/GraphicDesign/Trucell/Ripple Networks/RIPPLE FIBRE.jpg";
import imgRipple7 from "@/assets/GraphicDesign/Trucell/Ripple Networks/RIPPLE NETWORKS NEWEST IN AUSTRALIA.jpg";
import imgRipple8 from "@/assets/GraphicDesign/Trucell/Ripple Networks/Victory.jpg";
import imgRipple9 from "@/assets/GraphicDesign/Trucell/Ripple Networks/Voip.jpg";
import imgRipple10 from "@/assets/GraphicDesign/Trucell/Ripple Networks/family.jpg";
import imgRipple11 from "@/assets/GraphicDesign/Trucell/Ripple Networks/fast ripple.jpg";
import imgRipple12 from "@/assets/GraphicDesign/Trucell/Ripple Networks/slow internet.jpg";

import imgSpeech1 from "@/assets/GraphicDesign/Trucell/SpeechMike/SpeechMike1st.jpg";
import imgSpeech2 from "@/assets/GraphicDesign/Trucell/SpeechMike/SpeechMike2nd.jpg";
import imgSpeech3 from "@/assets/GraphicDesign/Trucell/SpeechMike/SpeechMike3rd.jpg";
import imgSpeech4 from "@/assets/GraphicDesign/Trucell/SpeechMike/SpeechMike4th.jpg";

import imgPrint1 from "@/assets/GraphicDesign/Trucell/TrucellPrint/trifoldinside.jpg";
import imgPrint2 from "@/assets/GraphicDesign/Trucell/TrucellPrint/trifoldoutside.jpg";

import imgSM1 from "@/assets/GraphicDesign/Trucell/TrucellSM/3CX SILVER PARTNER.jpg";
import imgSM2 from "@/assets/GraphicDesign/Trucell/TrucellSM/Adlumin.jpg";
import imgSM3 from "@/assets/GraphicDesign/Trucell/TrucellSM/DELL.jpg";
import imgSM4 from "@/assets/GraphicDesign/Trucell/TrucellSM/DONT SETTLE FOR LESS.jpg";
import imgSM5 from "@/assets/GraphicDesign/Trucell/TrucellSM/Fortinet - Quantum Radiology Group.jpg";
import imgSM6 from "@/assets/GraphicDesign/Trucell/TrucellSM/HP Z2.jpg";
import imgSM7 from "@/assets/GraphicDesign/Trucell/TrucellSM/SENTINELONE GARTNER.jpg";
import imgSM8 from "@/assets/GraphicDesign/Trucell/TrucellSM/SentinelOne Partnership Social media.jpg";

// Import local website screenshot assets
import imgWebCatering from "@/assets/Website Image/cateringbybryce.png";
import imgWebCookies from "@/assets/Website Image/cookiefundraisers.png";
import imgWebConcierge from "@/assets/Website Image/rootdigitalconcierge.png";
import imgWebMovers from "@/assets/Website Image/topnotchmoversutah.png";
import imgWebTrucell from "@/assets/Website Image/trucell.png";
import imgWebSteading from "@/assets/Website Image/Thesteading.png";
import imgWebHowBest2 from "@/assets/Website Image/howbest2.png";
import imgWebPuzzle from "@/assets/Website Image/puzzlegame.png";
import imgWebPiano from "@/assets/Website Image/safeandsoundpianos.jpg";
import imgWebFadeSociety from "@/assets/Website Image/fadesociety.png";






export const professionalSummary = {
  name: "Miguel Alfonso Sabater",
  titles: ["Graphic Designer", "Web Designer & Developer", "Marketing Manager"],
  location: "Baguio City, Philippines",
  email: "sabatermiguelalfonso@gmail.com",
  websiteUrl: "",


  bio: "Results-driven graphic designer and web developer with 9+ years of design experience and 5+ years building WordPress-based websites for clients across Australia and the Philippines. Proven ability to manage full branding projects — from logo and identity design through to high-converting landing pages and marketing campaigns. Holds an IELTS Academic Band 7.0 and a marketing management degree that bridges design craft with business strategy. Adept at managing multiple projects in fast-paced, deadline-driven environments."
};

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Web Developer",
    company: "Ghost Zero",
    location: "Remote",
    period: "May 2021 - Present",
    description: [
      "Developed and maintained web applications using modern frontend and backend technologies as part of a dynamic remote development team.",
      "Built and integrated AI automation workflows to streamline internal processes and client-facing deliverables.",
      "Collaborated with cross-functional teams to design, prototype, and ship production-ready features.",
      "Leveraged tools and APIs to automate repetitive tasks, reducing manual workload and improving operational efficiency.",
      "Contributed to codebase architecture, code reviews, and documentation to uphold development standards."
    ]
  },
  {
    id: "exp-2",
    role: "Marketing Manager & Web and Graphic Designer",
    company: "Trucell Australia",
    location: "Remote",
    period: "Jan 2018 - Apr 2021",
    description: [
      "Led all visual branding and marketing output for an Australian IT services company, managing design from concept to delivery across digital and print channels.",
      "Designed and developed marketing landing pages and campaign assets that directly supported lead generation and sales pipeline growth.",
      "Produced brand-consistent social media content, digital ads (Facebook, TikTok, Propeller), and promotional collateral for ongoing campaigns.",
      "Collaborated with sales and management to align creative output with business targets and quarterly marketing goals.",
      "Managed video editing and motion graphics using Sony Vegas Pro, Premiere Pro, and After Effects for marketing video content."
    ]
  },
  {
    id: "exp-6",
    role: "Web Designer & Developer",
    company: "Studio Twelve",
    location: "Remote",
    period: "",
    description: [
      "Created and optimized websites using Wix Studio for Bed & Breakfast and car rental businesses.",
      "Performed image editing and enhancements to ensure high-quality visual presentation.",
      "Managed business listings, including updating physical addresses and contact information.",
      "Added descriptive alt text to images to improve accessibility and search engine optimization (SEO)."
    ]
  },
  {
    id: "exp-7",
    role: "Marketing & Technical Virtual Assistant",
    company: "How Best 2",
    location: "Remote",
    period: "",
    description: [
      "Created marketing materials for social media channels and web platforms.",
      "Designed and developed digital books and promotional literature.",
      "Configured and managed email marketing automation workflows using HubSpot, Fluent CRM, Fluent Forms, and Fluent SMTP.",
      "Built and maintained responsive website pages and templates using WordPress and Elementor Pro."
    ]
  },
  {
    id: "exp-3",
    role: "Brand Coordinator",
    company: "Sports Resources Inc.",
    location: "Philippines",
    period: "Jun 2016 - Dec 2017",
    description: [
      "Coordinated brand strategy and creative direction for sports-related products and events.",
      "Produced marketing and advertising materials for brand campaigns, ensuring consistency across all touchpoints.",
      "Supported event marketing efforts with on-site coordination and promotional asset management."
    ]
  },
  {
    id: "exp-5",
    role: "Sales & Marketing Associate / Graphic Artist",
    company: "PMCM Events Management",
    location: "Philippines",
    period: "Feb 2015 - May 2016",
    description: [
      "Designed event marketing materials, promotional graphics, and social media assets for corporate and private events.",
      "Supported sales efforts through client outreach, proposal preparation, and on-site event coordination.",
      "Created visual identities and branding collateral aligned with each client's event theme and expectations."
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Web Design & Development",
    skills: [
      { name: "WordPress (Elementor Pro, Divi, WPBakery, Thrive Architect)" },
      { name: "Wix Platform" },
      { name: "HTML5, CSS3, ES6+ JavaScript" },
      { name: "MERN Stack (MongoDB, Express, React, Node.js)" },
      { name: "Figma (UI/UX Wireframing & Prototyping)" },
      { name: "VS Code & Development Workflows" },
      { name: "Bunny CDN & Asset Delivery" },
      { name: "Plugins (FluentCRM, WP Funnels, WooCommerce, Yoast SEO)" },
      { name: "CRO & Landing Page Optimization" },
      { name: "AI Automation Tools & Integration" }
    ]
  },
  {
    title: "Graphic Design & Branding",
    skills: [
      { name: "Adobe Photoshop" },
      { name: "Adobe Illustrator" },
      { name: "Adobe Lightroom" },
      { name: "Canva (Advanced Creator)" },
      { name: "Lottie Animations" },
      { name: "Pictory.ai (AI Video Creation)" },
      { name: "Brand Identity Design" },
      { name: "Logo Design & Brand Guidelines" },
      { name: "Print & Digital Collateral" }
    ]
  },
  {
    title: "Video & Motion",
    skills: [
      { name: "Sony Vegas Pro" },
      { name: "Adobe Premiere Pro" },
      { name: "Adobe After Effects" },
      { name: "Social Motion Graphics" },
      { name: "Cap Cut" },
      { name: "Filmora" },
      { name: "Canva" }
    ]
  },
  {
    title: "Marketing & Advertising",
    skills: [
      { name: "Facebook Ads Management" },
      { name: "TikTok Ads & Creator Strategy" },
      { name: "Propeller Ads" },
      { name: "CRMs (Go High Level, FluentCRM, HubSpot)" },
      { name: "Social Media Strategy & Planning" },
      { name: "Trello, Notion & Agile Operations" }
    ]
  }
];

export const certifications: Certification[] = [
  { name: "IELTS Academic — Band Score 7.0", issuer: "British Council / IDP" },
  { name: "DICT MERN Full Stack Web Development", issuer: "Department of ICT, Philippines" },
  { name: "Social Media Marketing Foundations", issuer: "LinkedIn Learning" },
  { name: "SEO Certified Professional", issuer: "HubSpot Academy" },
  { name: "Brand Strategy for Designers", issuer: "Creative Live" },
  { name: "Google AI Essentials", issuer: "Google" }
];

export const graphicDesignProjects: GraphicDesignProject[] = [
  {
    id: "gd-trucell-3cx",
    title: "Trucell 3CX Sales & Promo Suite",
    category: "Marketing",
    imageUrl: img3cx1,
    description: "Promotional sales sheet and marketing collateral designed to introduce client businesses to the robust unified communications features of the 3CX VoIP ecosystem.",
    tags: ["Sales Collateral", "Print Design", "Marketing Assets", "3CX VoIP"],
    imageGallery: [img3cx1, img3cx2, img3cx3]
  },
  {
    id: "gd-trucell-hp",
    title: "HP Z1 G9 Tower Desktop Campaign",
    category: "Marketing",
    imageUrl: imgHP1,
    description: "A high-impact print sales sheet customized for medical and radiology clinics, showcasing the extreme computing power and reliability of HP's Z1 G9 workstation desktop series.",
    tags: ["Radiology Tech", "Sales Sheets", "Tech Hardware", "B2B Marketing"],
    imageGallery: [imgHP1, imgHP2, imgHP3]
  },
  {
    id: "gd-trucell-lg",
    title: "LG Medical Monitors Showcase Poster",
    category: "Graphic Design",
    imageUrl: imgLG1,
    description: "Invitational and promotional poster designed to welcome Australian medical practitioners and diagnostic radiologists to experience LG's medical grade display showcase.",
    tags: ["Event Poster", "Healthcare Design", "Visual Arts", "B2B Outreach"],
    imageGallery: [imgLG1]
  },
  {
    id: "gd-trucell-pcmegamart",
    title: "PC MegaMart Web Promo Banners",
    category: "Graphic Design",
    imageUrl: imgPC1,
    description: "Sleek website hero banners, slides, and promotional GIFs designed for the PC MegaMart e-commerce storefront, optimized for device screens and customer engagement.",
    tags: ["Web Banners", "E-Commerce", "GIF Animations", "Promotional Design"],
    imageGallery: [imgPC1, imgPC2, imgPC3, imgPC4, imgPC5, imgPC6]
  },
  {
    id: "gd-trucell-ripple",
    title: "Ripple Networks B2B Social Campaign",
    category: "Marketing",
    imageUrl: imgRipple7,
    description: "Multi-channel social media marketing graphics, Facebook posts, LinkedIn slides, and Instagram feed assets designed to promote high-speed business internet across Australia.",
    tags: ["Social Media", "Campaign Strategy", "B2B Marketing", "Ripple Fibre"],
    imageGallery: [
      imgRipple1, imgRipple2, imgRipple3, imgRipple4, imgRipple5,
      imgRipple6, imgRipple7, imgRipple8, imgRipple9, imgRipple10,
      imgRipple11, imgRipple12
    ]
  },
  {
    id: "gd-trucell-speechmike",
    title: "Philips SpeechMike dictation sheet",
    category: "Marketing",
    imageUrl: imgSpeech1,
    description: "Professional B2B product sales sheet highlighting the dictation efficiency, key features, and ergonomic benefits of the Philips SpeechMike dictation system, tailored for healthcare clinics.",
    tags: ["Sales Sheets", "Philips Dictation", "Clinical Hardware", "Marketing Collateral"],
    imageGallery: [imgSpeech1, imgSpeech2, imgSpeech3, imgSpeech4]
  },
  {
    id: "gd-trucell-print",
    title: "Trucell Event Trifold Pamphlet",
    category: "Branding",
    imageUrl: imgPrint2,
    description: "A custom-designed trifold printed pamphlet showcasing Trucell's business IT services, cloud solutions, and support programs, distributed at regional corporate events and tech summits.",
    tags: ["Trifold Brochure", "Print Layout", "Event Pamphlet", "Brand Identity"],
    imageGallery: [imgPrint2, imgPrint1]
  },
  {
    id: "gd-trucell-sm",
    title: "Trucell Corporate Social Media Posters",
    category: "Marketing",
    imageUrl: imgSM8,
    description: "A comprehensive series of branded partnership graphics, vendor announcements, and cybersecurity warnings featuring Trucell partners like Fortinet, Adlumin, Dell, and SentinelOne.",
    tags: ["Social Graphics", "Cybersecurity", "Corporate Partnerships", "Brand Awareness"],
    imageGallery: [imgSM8, imgSM1, imgSM2, imgSM3, imgSM4, imgSM5, imgSM6, imgSM7]
  }
];


export const webProjects: WebProject[] = [
  {
    id: "web-fadesociety",
    title: "Fade Society",
    imageUrl: imgWebFadeSociety,
    description: "Designed and developed a premium website for a professional barbershop in Sydney, featuring an integrated online booking system for scheduling haircuts and grooming appointments.",
    tags: ["WordPress", "Elementor Pro", "Booking System", "Web Design"],
    demoUrl: "https://fade-society.vercel.app/",
    role: "Web Designer & Developer",
    imageGallery: [imgWebFadeSociety]
  },
  {
    id: "web-trucell",
    title: "Trucell Australia Lead Portal",
    imageUrl: imgWebTrucell,
    description: "Designed and developed a premium business IT and cybersecurity services portal using WordPress and Elementor Pro, integrated with HubSpot CRM pipelines for automated lead scoring and customer relationship management.",
    tags: ["WordPress", "Elementor Pro", "HubSpot", "CRO"],
    demoUrl: "",
    role: "Web Designer & Developer",
    imageGallery: [imgWebTrucell]
  },
  {
    id: "web-movers",
    title: "Top Notch Movers Utah",
    imageUrl: imgWebMovers,
    description: "Designed and developed a conversion-focused moving service website using WordPress and Elementor Pro, integrated with GoHighLevel CRM workflows for instant booking quotes, SMS alerts, and lead routing.",
    tags: ["WordPress", "Elementor Pro", "GoHighLevel", "CRO"],
    demoUrl: "",
    role: "Web Designer & Developer",
    imageGallery: [imgWebMovers]
  },
  {
    id: "web-catering",
    title: "Catering By Bryce Storefront",
    imageUrl: imgWebCatering,
    description: "A custom food catering order and event booking website engineered on WordPress with Elementor Pro layouts, connected with GoHighLevel forms for quote requests and client scheduling.",
    tags: ["WordPress", "Elementor Pro", "GoHighLevel", "E-Commerce"],
    demoUrl: "",
    role: "Web Designer & Developer",
    imageGallery: [imgWebCatering]
  },
  {
    id: "web-cookies",
    title: "Cookie Fundraisers Portal",
    imageUrl: imgWebCookies,
    description: "Bulk cookie fundraising campaign portal built using WordPress and Elementor Pro, utilizing GoHighLevel automation pipelines to sync orders, campaign leads, and donor contact cards.",
    tags: ["WordPress", "Elementor Pro", "GoHighLevel", "Fundraising"],
    demoUrl: "",
    role: "Web Designer & Developer",
    imageGallery: [imgWebCookies]
  },
  {
    id: "web-concierge",
    title: "Root Digital Concierge Panel",
    imageUrl: imgWebConcierge,
    description: "A luxury digital concierge real estate website built using WordPress and Elementor Pro, hooked into GoHighLevel backend pipelines for immediate broker notifications and automated lead routing.",
    tags: ["WordPress", "Elementor Pro", "GoHighLevel", "Real Estate"],
    demoUrl: "",
    role: "Web Designer & Developer",
    imageGallery: [imgWebConcierge]
  },
  {
    id: "web-steading",
    title: "The Steading",
    imageUrl: imgWebSteading,
    description: "An elegant showcase and accommodation booking website custom built on the Wix platform, designed with responsive layouts and premium aesthetic elements.",
    tags: ["Wix", "Web Design", "Responsive Layout"],
    demoUrl: "",
    role: "Web Designer",
    imageGallery: [imgWebSteading]
  },
  {
    id: "web-howbest2",
    title: "HowBest2 Portal",
    imageUrl: imgWebHowBest2,
    description: "A conversion-driven web platform designed with WordPress and Elementor Pro, using Fluent Forms for interactive data capture and connected to FluentCRM and HubSpot backend pipelines.",
    tags: ["WordPress", "Elementor Pro", "Fluent Forms", "HubSpot", "FluentCRM"],
    demoUrl: "",
    role: "Web Designer & Developer",
    imageGallery: [imgWebHowBest2]
  },
  {
    id: "web-puzzle",
    title: "Sliding Tile Puzzle Game",
    imageUrl: imgWebPuzzle,
    description: "An interactive sliding tile puzzle game built with custom HTML5, CSS3, and JavaScript logic. Features move counters, target guides, and responsive layouts.",
    tags: ["JavaScript", "HTML5", "CSS3", "Game Logic"],
    demoUrl: "https://puzzlegame-one.vercel.app",
    role: "Frontend Developer",
    imageGallery: [imgWebPuzzle]
  },
  {
    id: "web-piano",
    title: "Safe & Sound Pianos Mobile Prototype",
    imageUrl: imgWebPiano,
    description: "An interactive mobile UI/UX design prototype for a professional piano moving company, designed in Figma featuring clean typography, clear book-now funnels, and dynamic layouts.",
    tags: ["Figma", "UI/UX Design", "Mobile Prototype"],
    demoUrl: "https://www.figma.com/proto/f8YIIzMWHjlUbJREVPaiIY/Miguel-Alfonso-Sabater-s-team-library?node-id=2311-3&starting-point-node-id=2311%3A3",
    role: "UI/UX Designer",
    imageGallery: [imgWebPiano]
  }
];




