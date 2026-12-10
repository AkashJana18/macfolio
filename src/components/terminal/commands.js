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
const PORTFOLIO = "https://akashjana.tech";
const GITHUB = "https://github.com/AkashJana18";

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
          "Akash is a Solana and full-stack engineer based in Mumbai.",
          "He works in Rust and TypeScript on VM conformance tooling, consensus simulators, trading copilots, and the interfaces on top.",
          "Solana Fellow with Superteam India, selected from 893 applicants.",
        ],
      }),
    },
    skills: {
      description: "list languages, backend, web3, and infra skills",
      execute: () => {
        return {
          output: techStack.map(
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
        output: ["akash: solana / rust engineer, full-stack, quiet shipper."],
      }),
    },
    links: {
      description: "show portfolio, GitHub, and channel links",
      execute: () => ({
        output: [
          `Portfolio: ${PORTFOLIO}`,
          `GitHub: ${GITHUB}`,
          `Email: akashjana663@gmail.com`,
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
          "Next step: akashjana663@gmail.com",
        ],
      }),
    },
  };

  return commands;
};
