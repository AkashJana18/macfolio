import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { Flip } from "gsap/Flip";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(Flip);

const WindowWrapper = (Component, windowKey) => {
  const Wrapped = (props) => {
    const { focusWindow, windows } = useWindowStore();
    const { isOpen, isMinimized, isMaximized, zIndex } = windows[windowKey];
    const ref = useRef(null);
    const draggableRef = useRef(null);
    const prevMinimizedRef = useRef(isMinimized);
    useGSAP(() => {
      const el = ref.current;
      if (!el || !isOpen) return;

      el.style.display = "block";

      gsap.fromTo(
        el,
        {
          scale: 0.8,
          opacity: 0,
          y: 40,
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
        }
      );
    }, [isOpen]);

    useGSAP(() => {
      const el = ref.current;
      if (!el) return;
      const header = el.querySelector("#window-header");
      const [instance] = Draggable.create(el, {
        trigger: header || el,
        cancel:
          "input, textarea, button, a, select, option, [contenteditable='true']",
        onPress: () => focusWindow(windowKey),
      });
      draggableRef.current = instance;
      return () => instance.kill();
    }, []);

    useLayoutEffect(() => {
      const draggable = draggableRef.current;
      if (!draggable) return;
      if (isMaximized) {
        draggable.disable();
        return;
      }
      draggable.enable();
    }, [isMaximized]);

    useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return;
      const wasMinimized = prevMinimizedRef.current;
      prevMinimizedRef.current = isMinimized;
      gsap.killTweensOf(el);

      if (!isOpen) {
        el.style.display = "none";
        return;
      }

      // macOS-like minimize: shrink toward dock area at bottom center.
      if (isMinimized) {
        const rect = el.getBoundingClientRect();
        const targetX = window.innerWidth / 2 - (rect.left + rect.width / 2);
        const targetY = window.innerHeight - (rect.top + rect.height / 2) - 24;

        gsap.to(el, {
          x: targetX,
          y: targetY,
          scale: 0.18,
          opacity: 0,
          duration: 0.32,
          ease: "power2.in",
          onComplete: () => {
            if (ref.current && isMinimized) {
              ref.current.style.display = "none";
            }
          },
        });
        return;
      }

      if (wasMinimized) {
        el.style.display = "block";
        gsap.fromTo(
          el,
          {
            scale: 0.18,
            opacity: 0,
            y: window.innerHeight * 0.32,
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.34,
            ease: "power3.out",
          }
        );
        return;
      }

      el.style.display = "block";
      gsap.set(el, { x: 0, y: 0, scale: 1, opacity: 1 });
    }, [isMinimized, isOpen]);

    useLayoutEffect(() => {
      const el = ref.current;
      if (!el || !isOpen || isMinimized) return;
      const state = Flip.getState(el);
      if (isMaximized) {
        el.classList.add("maximized");
      } else {
        el.classList.remove("maximized");
      }
      Flip.from(state, {
        duration: 0.36,
        ease: "power2.inOut",
        absolute: true,
      });
    }, [isMaximized, isMinimized, isOpen]);

    return (
      <section id={windowKey} ref={ref} style={{ zIndex }} className="window absolute">
        <Component {...props} />
      </section>
    );
  };
  Wrapped.displayName = `WindowWrapper(${
    Component.displayName || Component.name || "Component"
  })`;
  return Wrapped;
};

export default WindowWrapper;
