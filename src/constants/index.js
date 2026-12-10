export const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

export const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

export const dockApps = [
  {
    id: "finder",
    name: "Finder", // was "Finder"
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery", // was "Photos"
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Terminal", // was "Terminal"
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive", // was "Trash"
    icon: "trash.png",
    canOpen: false,
  },
];

export const INITIAL_Z_INDEX = 1000;

export const WINDOW_CONFIG = {
  finder: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  contact: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  resume: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  safari: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  photos: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  terminal: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  txtfile: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  imgfile: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
};

export const techStack = [
  {
    category: "Languages",
    items: ["Rust", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Axum", "REST", "WebSockets"],
  },
  {
    category: "Web3",
    items: ["Solana", "Anchor", "Token-2022", "LiteSVM", "SBPF"],
  },
  {
    category: "Data",
    items: ["PostgreSQL", "MongoDB", "Supabase"],
  },
  {
    category: "Infra",
    items: ["Docker", "GitHub Actions", "Linux", "WASM"],
  },
];

export const blogPosts = [
  {
    id: 1,
    date: "Sept 2026",
    title: "How to Change Your Herdr Theme",
    image: "/images/blog-herdr.jpg",
    link: "https://dev.to/akashjana/how-to-change-your-herdr-theme-37e5",
  },
  {
    id: 2,
    date: "2026",
    title: "Superteam CTF v2: A Beginner's Journey into Solana Security",
    image: "/images/blog-ctf.jpg",
    link: "https://coinsbench.com/superteam-ctf-v2-a-beginners-journey-into-solana-security-1bb072e296f9",
  },
  {
    id: 3,
    date: "Dec 2025",
    title: "PayPal Froze $50,000 of a Startup's Money",
    image: "/images/blog-paypal.jpg",
    link: "https://medium.com/@akashjana663/paypal-froze-50-000-of-a-startups-money-9dc6ae1b8f79",
  },
  {
    id: 4,
    date: "Aug 2025",
    title: "Bridging OrbitDB with Storacha for Decentralized Database Backups",
    image: "/images/blog-orbitdb.png",
    link: "https://medium.com/@akashjana663/bridging-orbitdb-with-storacha-decentralized-database-backups-44c7bee5c395",
  },
];

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 101,
      name: "Solana Consensus Lab",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5",
      windowPosition: "top-[5vh] left-5",
      children: [
        {
          id: 1011,
          name: "Solana Consensus Lab.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "An interactive, paper-faithful simulator that walks a transaction through Solana consensus, side by side under TowerBFT and Alpenglow.",
            "The simulation core is written in Rust and compiled to WebAssembly behind a React and TypeScript interface, so every fork choice and vote credit is inspectable instead of hand-waved.",
            "Built to make the protocol paper legible: slot timing, vote credits, and fork choice in one place.",
            "Live at solanaconsensuslab.com with 9 GitHub stars.",
          ],
        },
        {
          id: 1012,
          name: "solanaconsensuslab.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://solanaconsensuslab.com",
          position: "top-10 right-20",
        },
        {
          id: 1013,
          name: "consensus.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/projects/consensus.jpg",
        },
        {
          id: 1014,
          name: "Source Code.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/AkashJana18/solana-consensus-lab",
          position: "top-60 right-20",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 102,
      name: "PerpsAI",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-[12rem]",
      windowPosition: "top-[20vh] left-7",
      children: [
        {
          id: 1021,
          name: "PerpsAI Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          description: [
            "PerpsAI is an AI-native trading copilot for Solana perpetuals and prediction markets.",
            "Chat to define a strategy, evaluate it on paper first, and get a reason log for every decision the agent makes.",
            "Devnet execution on Phoenix keeps the risk real without the money.",
            "Built with Next.js, TypeScript, the Solana wallet adapter, and Phoenix.",
          ],
        },
        {
          id: 1022,
          name: "perpsai.vercel.app",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://perpsai.vercel.app",
          position: "top-20 left-20",
        },
        {
          id: 1023,
          name: "perpsai.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "/images/projects/perpsai.jpg",
        },
        {
          id: 1024,
          name: "Source Code.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/AkashJana18/perpsai",
          position: "top-60 left-5",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 103,
      name: "solean",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-[23rem]",
      windowPosition: "top-[33vh] left-7",
      children: [
        {
          id: 1031,
          name: "solean Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-10 left-5",
          description: [
            "solean is an independent differential conformance harness for Lean-on-Solana artifacts.",
            "It runs one scenario on Agave and a candidate VM, then minimizes every behavioral difference it finds.",
            "34 of 34 corpus cases agree, across 17 tagged releases and CI on every push.",
            "Written in Rust with Lean 4 fixtures and a reproducible case corpus.",
          ],
        },
        {
          id: 1032,
          name: "github.com/AkashJana18/solean",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/AkashJana18/solean",
          position: "top-10 right-20",
        },
        {
          id: 1033,
          name: "solean.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/projects/solean.jpg",
        },
        {
          id: 1034,
          name: "Source Code.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/AkashJana18/solean",
          position: "top-60 right-20",
        },
      ],
    },
    // ▶ Project 4
    {
      id: 104,
      name: "Olympia Quest",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-[14rem] left-5",
      windowPosition: "top-[10vh] left-[20vw]",
      children: [
        {
          id: 1041,
          name: "Olympia Quest.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-6 left-8",
          description: [
            "Olympia Quest is a playable remote floor for Solana Breakpoint 2026.",
            "Two floors, twelve quests, wallet-signed receipts, and a sponsor report that event teams can actually read.",
            "Playable without a wallet: progress stays local until you choose to sign.",
            "Built with React, TypeScript, Canvas, and the Solana wallet adapter.",
          ],
        },
        {
          id: 1042,
          name: "breakpoint26.solanaconsensuslab.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://breakpoint26.solanaconsensuslab.com/",
          position: "top-10 right-16",
        },
        {
          id: 1043,
          name: "olympia.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-44 left-24",
          imageUrl: "/images/projects/olympia.jpg",
        },
        {
          id: 1044,
          name: "Source Code.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/AkashJana18/olympia-quest",
          position: "top-56 right-24",
        },
      ],
    },

    // ▶ Project 5
    {
      id: 105,
      name: "Ghost",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-[14rem] left-[12rem]",
      windowPosition: "top-[18vh] left-[28vw]",
      children: [
        {
          id: 1051,
          name: "Ghost Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-6 left-10",
          description: [
            "Ghost is prepaid gas for Solana.",
            "A primary wallet tops up once; an alt wallet can then send tokens with 0 SOL while Ghost pays the network fee and debits the note.",
            "Built with a team of four at a Solana hackathon, spanning program logic, wallet flows, and the product surface.",
            "Live at ghostlabshq.xyz.",
          ],
        },
        {
          id: 1052,
          name: "ghostlabshq.xyz",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://ghostlabshq.xyz",
          position: "top-12 right-20",
        },
        {
          id: 1053,
          name: "ghost.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-48 left-32",
          imageUrl: "/images/projects/ghost.jpg",
        },
        {
          id: 1054,
          name: "Source Code.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/arnabbhowmik07/Ghost",
          position: "top-60 right-28",
        },
      ],
    },

    // ▶ Project 6
    {
      id: 106,
      name: "CopilotMate",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-[14rem] left-[23rem]",
      windowPosition: "top-[25vh] left-[18vw]",
      children: [
        {
          id: 1061,
          name: "CopilotMate.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-6 left-12",
          description: [
            "CopilotMate is an open-source AI productivity assistant built with CopilotKit, Groq, and Llama 3.",
            "It brings todos, spreadsheets, expense tracking, chat, and study tools into one workspace.",
            "95 GitHub stars, a Best Implementation award, and a demo video that still gets shared.",
            "Built with Next.js, Tailwind CSS, Framer Motion, and the Groq SDK.",
          ],
        },
        {
          id: 1062,
          name: "copilotmate demo (YouTube)",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://youtu.be/qPVRPUH8ewU",
          position: "top-14 right-24",
        },
        {
          id: 1063,
          name: "copilotmate.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-44 left-36",
          imageUrl: "/images/copilotmate.png",
        },
        {
          id: 1064,
          name: "Source Code.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/AkashJana18/copilotmate",
          position: "top-60 right-20",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Universal pfp.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/dp.jpg",
    },
    {
      id: 2,
      name: "foodie-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-72",
      imageUrl: "/images/foodie-me.jpg",
    },
    {
      id: 3,
      name: "casual-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-52 left-80",
      imageUrl: "/images/casual-me.jpg",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Solana / Rust Engineer, Full-Stack",
      image: "/images/formal-me.jpg",
      description: [
        "Hey, I'm Akash, a Solana and full-stack engineer based in Mumbai.",
        "I work across Rust and TypeScript: VM conformance tooling, consensus simulators, trading copilots, and the interfaces that make them usable.",
        "In 2026 I was a Solana Fellow with Superteam India, selected from 893 applicants. I also contribute to open source, with merged work in neatlogs/neatroots, MindsDB, Instill AI, and DocsGPT.",
        "Outside code I'm painting, playing chess, watching anime, or on a long walk that turns into a food trip.",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      href: "/files/Akash-Jana-Resume.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

import {
  FaLinkedin,
  FaDev,
  FaDiscord,
  FaInstagram,
  FaMedium,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
export const contactLinks = [
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://linkedin.com/in/akashjana",
    icon: FaLinkedin,
    color: "text-[#0A66C2]",
  },
  {
    id: "youtube",
    name: "Youtube",
    href: "https://www.youtube.com/@akaverselive",
    icon: FaYoutube,
    color: "text-[#EA4335]",
  },
  {
    id: "twitter",
    name: "X (Twitter)",
    href: "https://x.com/akashjana__",
    icon: FaXTwitter,
    color: "text-black",
  },
  {
    id: "discord",
    name: "Discord",
    href: "https://discord.com/invite/DzkNvwbgc8",
    icon: FaDiscord,
    color: "text-[#5865F2]",
  },
  {
    id: "medium",
    name: "Medium",
    href: "https://medium.com/@akashjana663",
    icon: FaMedium,
    color: "text-black",
  },
  {
    id: "dev",
    name: "DEV.to",
    href: "https://dev.to/akashjana",
    icon: FaDev,
    color: "text-black",
  },

  {
    id: "instagram",
    name: "Instagram",
    href: "https://instagram.com/akashjana__",
    icon: FaInstagram,
    color: "text-purple-500",
  },
];
