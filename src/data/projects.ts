import { projectTech } from "@/data/tech";
import type { TechItem } from "@/data/tech";

export interface Project {
  name: string;
  imgSrc:string;
  description: string;
  techStack: TechItem[];
  liveLink: string;
  githubLink: string;
  about: string;
  features: string[];
}

export const projects: Project[] = [
  {
    name: "AI-Recipe Platform",
    imgSrc: "/projects/ai-recipe.png",
    description:
      "An AI-powered recipe platform that simplifies cooking by generating personalized recipes, providing smart ingredient-based suggestions, and helping users manage their recipes and pantry efficiently.",
    about:
      "A full-stack web application integrating Google Gemini and Groq AI to deliver intelligent recipe generation and pantry-based meal recommendations. It provides a centralized platform where users can discover, save, organize, and export recipes.",
    features: [
      "AI Recipe Generation: Generate personalized recipes using Google Gemini AI.",
      "Smart Pantry Suggestions: Get AI-powered recipe recommendations based on available ingredients using Groq AI.",
      "Recipe Management: Save, organize, and manage personal recipes in one place.",
      "PDF Recipe Export: Download and export recipes as PDF for offline access.",
    ],
    techStack: [
      projectTech.react,
      projectTech.vite,
      projectTech.shadcnui,
      projectTech.nodejs,
      projectTech.tailwindcss,
      projectTech.jwt,
      projectTech.postgresql,
      projectTech.webcodecs,
      projectTech.framermotion,
    ],
    liveLink: "https://airecipeplatform.netlify.app/",
    githubLink: "https://github.com/gaurav1949/ai-recipe-platform",
  },

  {
    name: "Civic-Connect",
    imgSrc: "/projects/civic-connect.png",
    description:
      "A civic engagement platform connecting citizens with local government, enabling issue reporting, feedback, and transparent communication.",
    about:
      "A web application designed to bridge the gap between citizens and local authorities. Users can report civic issues, track their status, and receive updates. The platform fosters transparency and encourages community participation.",
    features: [
      "Issue Reporting: Citizens can submit civic issues with location and images.",
      "Status Tracking: Real-time updates on reported issues.",
      "Feedback System: Users can provide feedback on resolutions.",
      "Admin Dashboard: Authorities manage, assign, and resolve issues efficiently.",
    ],
    techStack: [
      projectTech.react,
      projectTech.vite,
      projectTech.tailwindcss,
      projectTech.shadcnui,
      projectTech.nodejs,
      projectTech.postgresql,
      projectTech.jwt,
    ],
    liveLink: "https://civic-connects.netlify.app/",
    githubLink: "https://github.com/gaurav1949/civic-connect",
  },
  
   

  {
    name: "URL Shortener",
    imgSrc: "/projects/shortener.png",
    description:
      "A production URL shortener with sub-20ms edge redirects, smart device routing, auto-destruct links, and deep click analytics - deployed across Cloudflare, Render, and Vercel.",
    about:
      "A full-stack URL shortener & analytics platform. Short links resolve in under 20ms via a Go WebAssembly worker on Cloudflare Edge that queries Upstash Redis - asynchronously logging click data to PostgreSQL through Spring Boot. Supports custom aliases, auto-destruct limits, password protection, smart iOS/Android routing, QR codes, and deep per-link analytics with UTM tracking, referrer categorization, and a 7-day growth velocity.",
    features: [
      "Go WebAssembly worker on Cloudflare Edge handles redirects in under 20ms across 300+ global locations using Upstash Redis REST",
      "Redirect cache is warmed eagerly on link creation so the first click always hits Redis, never the database",
      "Auto-destruct links automatically deactivate and evict from cache once a max click threshold is reached",
      "Smart device routing resolves separate iOS, Android, and desktop destinations from the User-Agent at the edge",
      "Click tracking runs asynchronously via ctx.waitUntil so analytics writes never affect redirect speed",
      "Edge asset caching for static bundles eliminates cold-start 502 errors on Render's free tier",
      "Per-link analytics cover browser, OS, country, referrer category, UTM params, a 7×24 traffic heatmap, and 7-day growth velocity",
      "Links can be password-protected with bcrypt hashing, generate QR codes, and export analytics as CSV or JSON",
    ],
    techStack: [
      // backend

     

      // frontend
      projectTech.react,
      projectTech.vite,
      projectTech.tailwindcss,
      projectTech.shadcnui,
      projectTech.framermotion,
      projectTech.postgresql,
      // devops
      projectTech.cloudflare,
      projectTech.docker,
      // auth / other
      projectTech.jwt,
      projectTech.webassembly,
    ],
    liveLink: "",
    githubLink: "",
  },
  
  {
    name: "Passop",
    imgSrc: "/projects/passop.png",
    description:
       "A web-based password manager that allows users to securely organize and manage their website credentials in one centralized platform.",
    about:
       "A React-based application designed to simplify password management by allowing users to store, access, update, and delete website credentials through an intuitive interface.",
    features: [
      "Credential Management: Save and manage website details, usernames, and passwords in one place.",

      "Password Visibility Toggle: Show or hide passwords for convenient access.",

      "Quick Copy to Clipboard: Instantly copy website details, usernames, and passwords.",

      "Edit & Delete Credentials: Update existing credentials or remove entries whenever required."
    ],
    techStack: [
      projectTech.react,
      projectTech.vite,
      projectTech.tailwindcss,
      projectTech.nodejs,
      projectTech.postgresql,
    ],
    liveLink: "",
    githubLink: "https://github.com/gaurav1949/Password-manager",
  }

];