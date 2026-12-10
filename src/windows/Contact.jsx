import WindowWrapper from "#hoc/WindowWrapper";
import { useState } from "react";
import { Copy, Check, Link } from "lucide-react";
import { contactLinks } from "#constants";
import WindowControls from "#components/WindowControls";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const email = "akashjana663@gmail.com";
  const socialStyles = {
    linkedin: { tile: "social-link social-link-linkedin", icon: "social-icon" },
    youtube: { tile: "social-link social-link-youtube", icon: "social-icon" },
    twitter: { tile: "social-link social-link-x", icon: "social-icon" },
    discord: { tile: "social-link social-link-discord", icon: "social-icon" },
    medium: { tile: "social-link social-link-medium", icon: "social-icon" },
    dev: { tile: "social-link social-link-dev", icon: "social-icon" },
    instagram: { tile: "social-link social-link-instagram", icon: "social-icon" },
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      // fallback (older browsers)
      const textarea = document.createElement("textarea");
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);

      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    }
  };

  return (
    <>
      <div id="window-header">
        <WindowControls target="contact" />
        <h2>Contact me</h2>
      </div>

      <div className="p-5 flex justify-evenly items-center w-full">
        <img src="/images/dp.jpg" alt="Akash" className="w-40 rounded-3xl" />
        <div className="w-full p-5 flex flex-col">
          {/* Micro bio line */}
          <h2 className="text-lg text-gray-600 text-cover">
            Solana / Rust Engineer · Full-stack
          </h2>

          {/* Status + preferred hint */}
          <p className="text-gray-600">
            Open to full-time roles. Mumbai based, remote-friendly.
          </p>

          {/* Copy email button */}
          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleCopy}
              className="contact-action group inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm
                     hover:shadow-md hover:bg-gray-50 active:scale-[0.98] transition"
            >
              {copied ? (
                <>
                  <Check className="size-4 text-green-600" />
                  <span className="text-green-700">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-4 text-gray-600 group-hover:text-gray-800 transition" />
                  <span>Copy email</span>
                </>
              )}
            </button>
            <a
              href="https://akashjana.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-action group inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm
                     hover:shadow-md hover:bg-gray-50 active:scale-[0.98] transition"
            >
              <Link className="size-4 text-gray-600 group-hover:text-gray-800 transition" />
              akashjana.tech
            </a>
          </div>
        </div>
      </div>
      <div className="contact-socials">
        {contactLinks.map(({ id, name, href, icon: Icon }) => (
          <a
            key={id}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            className={socialStyles[id]?.tile || "social-link"}
          >
            <Icon className={socialStyles[id]?.icon || "social-icon"} />
          </a>
        ))}
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
