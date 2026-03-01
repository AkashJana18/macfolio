import { locations, techStack } from "#constants";

const PROJECT_NAMES = locations.work.children.map(({ name }) => name);
const WINDOW_ALIASES = {
  resume: "resume",
  contact: "contact",
  gallery: "photos",
  photos: "photos",
  projects: "finder",
  finder: "finder",
  articles: "safari",
  safari: "safari",
  terminal: "terminal",
};

const YOUTUBE_CHANNEL = "https://www.youtube.com/channel/UCyGcYXATwQpKcszhMo1Tpmw";
const LINKTREE = "https://linktr.ee/akaverselive";

const openKnownWindow = (openWindow, name) => {
  const target = WINDOW_ALIASES[name];
  if (!target) return false;
  openWindow(target);
  return target;
};

export const getTerminalWelcome = () => [
  "Last login: Mon Mar 2 2026 on macfolio",
  "Type `help` to view available commands.",
];

export const createCommands = ({ openWindow }) => {
  const commands = {
    help: {
      description: "show available commands",
      execute: () => ({
        output: [
          "Available commands:",
          ...Object.entries(commands).map(
            ([name, command]) => `  ${name} - ${command.description}`
          ),
        ],
      }),
    },
    about: {
      description: "print developer introduction",
      execute: () => ({
        output: [
          "Akash is a frontend and Web3 developer focused on polished interfaces, motion, and product-minded builds.",
          "He works across React, Next.js, TypeScript, Rust, and modern web stacks.",
        ],
      }),
    },
    skills: {
      description: "list frontend and web3 skills",
      execute: () => {
        const featured = techStack.filter(({ category }) =>
          ["Frontend", "Styling", "Web3"].includes(category)
        );

        return {
          output: featured.map(
            ({ category, items }) => `${category}: ${items.join(", ")}`
          ),
        };
      },
    },
    projects: {
      description: "list available projects",
      execute: () => ({
        output: [
          "Available projects:",
          ...PROJECT_NAMES.map((name) => `  - ${name}`),
          "Use `open projects` to browse them in Finder.",
        ],
      }),
    },
    open: {
      description: "open <name> like resume, contact, gallery, projects",
      execute: ({ args }) => {
        const requested = args[0]?.toLowerCase();
        if (!requested) {
          return {
            output: [
              "usage: open <name>",
              "available: resume, contact, gallery, projects, safari, terminal",
            ],
          };
        }

        const opened = openKnownWindow(openWindow, requested);
        if (!opened) {
          return { output: [`unable to open: ${requested}`] };
        }

        return { output: [`opening ${requested}...`] };
      },
    },
    resume: {
      description: "open Resume window",
      execute: () => {
        openWindow("resume");
        return { output: ["opening resume..."] };
      },
    },
    contact: {
      description: "open Contact window",
      execute: () => {
        openWindow("contact");
        return { output: ["opening contact..."] };
      },
    },
    gallery: {
      description: "open Gallery window",
      execute: () => {
        openWindow("photos");
        return { output: ["opening gallery..."] };
      },
    },
    coffee: {
      description: "brew support and open contact",
      execute: () => {
        openWindow("contact");
        return {
          output: [
            "Brewing support...",
            "Support.app is not wired in this build, so Contact has been opened instead.",
          ],
        };
      },
    },
    whoami: {
      description: "print short developer identity",
      execute: () => ({
        output: ["akash: frontend engineer, Web3 builder, quiet shipper."],
      }),
    },
    chess: {
      description: "show chess and YouTube links",
      execute: () => ({
        output: [
          `Chess + socials: ${LINKTREE}`,
          `YouTube: ${YOUTUBE_CHANNEL}`,
        ],
      }),
    },
    clear: {
      description: "clear terminal screen",
      execute: () => ({ clear: true }),
    },
    "sudo hire akash": {
      description: "print a humorous success message",
      execute: () => ({
        output: [
          "[sudo] password for recruiter: ********",
          "Access granted. Akash hired successfully.",
        ],
      }),
    },
  };

  return commands;
};
