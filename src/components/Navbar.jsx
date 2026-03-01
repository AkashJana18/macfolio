import dayjs from "dayjs";
import { useEffect, useRef, useState } from "react";

import { navIcons, navLinks } from "#constants";
import useThemeStore from "#store/theme";
import useWindowStore from "#store/window";

const Navbar = () => {
  const { openWindow } = useWindowStore();
  const { theme, toggleTheme } = useThemeStore();
  const [isControlCenterOpen, setIsControlCenterOpen] = useState(false);
  const controlCenterRef = useRef(null);

  useEffect(() => {
    const isDark = theme === "dark";
    document.body.classList.toggle("theme-dark", isDark);
    document.body.classList.toggle("theme-light", !isDark);
  }, [theme]);

  useEffect(() => {
    const onOutsideClick = (event) => {
      if (!controlCenterRef.current?.contains(event.target)) {
        setIsControlCenterOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="apple logo" className="nav-logo" />
        <p className="font-bold">Akash's Portfolio</p>

        <ul>
          {navLinks.map(({ id, name, type }) => (
            <li key={id} onClick={() => openWindow(type)}>
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <ul>
          {navIcons.map((icon) => (
            <li key={icon.id}>
              {icon.img.includes("mode.svg") ? (
                <div className="control-center" ref={controlCenterRef}>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => setIsControlCenterOpen((prev) => !prev)}
                    aria-label="Toggle control center"
                    aria-expanded={isControlCenterOpen}
                  >
                    <img
                      src={icon.img}
                      alt="control-center"
                      className="nav-icon icon-hover"
                    />
                  </button>

                  {isControlCenterOpen ? (
                    <div className="control-center-panel">
                      <div className="control-row">
                        <div>
                          <p>Appearance</p>
                          <span>{theme === "dark" ? "Dark" : "Light"} mode</span>
                        </div>
                        <button
                          type="button"
                          className={`theme-switch ${theme === "dark" ? "is-on" : ""}`}
                          onClick={toggleTheme}
                          aria-label="Toggle theme"
                          aria-pressed={theme === "dark"}
                        >
                          <span className="knob" />
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <img
                  src={icon.img}
                  alt={`icon-${icon.id}`}
                  className="nav-icon icon-hover"
                />
              )}
            </li>
          ))}
        </ul>

        <time>{dayjs().format("ddd MMM D h:mm A")}</time>
      </div>
    </nav>
  );
};

export default Navbar;
