import { useEffect, useMemo, useRef, useState } from "react";

import useWindowStore from "#store/window";

import { createCommands, getTerminalWelcome } from "./commands";
import { executeCommand } from "./execute";

const PROMPT = "akash@macfolio %";
const URL_PATTERN = /(https?:\/\/[^\s]+)/g;

const renderLine = (line, keyPrefix) => {
  const segments = line.split(URL_PATTERN);

  return segments.map((segment, index) => {
    if (!segment) return null;

    if (URL_PATTERN.test(segment)) {
      URL_PATTERN.lastIndex = 0;
      return (
        <a
          key={`${keyPrefix}-${index}`}
          href={segment}
          target="_blank"
          rel="noreferrer"
          className="terminal-link"
          onMouseDown={(event) => event.stopPropagation()}
        >
          {segment}
        </a>
      );
    }

    URL_PATTERN.lastIndex = 0;
    return <span key={`${keyPrefix}-${index}`}>{segment}</span>;
  });
};

const TerminalShell = () => {
  const { openWindow } = useWindowStore();
  const commands = useMemo(() => createCommands({ openWindow }), [openWindow]);
  const [entries, setEntries] = useState(() => [
    {
      id: crypto.randomUUID(),
      input: null,
      output: getTerminalWelcome(),
    },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(null);
  const [draft, setDraft] = useState("");
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [entries]);

  const focusInput = () => inputRef.current?.focus();

  const handleSubmit = (event) => {
    event.preventDefault();

    const result = executeCommand(value, commands);
    if (!result) {
      focusInput();
      return;
    }

    setHistory((current) => [...current, result.input]);
    setHistoryIndex(null);
    setDraft("");
    setValue("");

    if (result.clear) {
      setEntries([]);
      focusInput();
      return;
    }

    setEntries((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        input: result.input,
        output: result.output,
      },
    ]);
    focusInput();
  };

  const handleHistoryNavigation = (direction) => {
    if (!history.length) return;

    if (direction === "up") {
      const nextIndex =
        historyIndex === null
          ? history.length - 1
          : Math.max(historyIndex - 1, 0);
      if (historyIndex === null) {
        setDraft(value);
      }
      setHistoryIndex(nextIndex);
      setValue(history[nextIndex]);
      return;
    }

    if (historyIndex === null) return;

    const nextIndex = historyIndex + 1;
    if (nextIndex >= history.length) {
      setHistoryIndex(null);
      setValue(draft);
      return;
    }

    setHistoryIndex(nextIndex);
    setValue(history[nextIndex]);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      handleHistoryNavigation("up");
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      handleHistoryNavigation("down");
    }
  };

  return (
    <div
      className="terminal-shell"
      onMouseDown={(event) => {
        event.stopPropagation();
        focusInput();
      }}
    >
      <div className="terminal-screen">
        <div className="terminal-output" aria-live="polite">
          {entries.map(({ id, input, output }) => (
            <div key={id} className="terminal-block">
              {input ? (
                <div className="terminal-line">
                  <span className="terminal-prompt">{PROMPT}</span>
                  <span className="terminal-command">{input}</span>
                </div>
              ) : null}

              {output.map((line, index) => (
                <p key={`${id}-${index}`} className="terminal-response">
                  {renderLine(line, `${id}-${index}`)}
                </p>
              ))}
            </div>
          ))}

          <form className="terminal-form" onSubmit={handleSubmit}>
            <label className="terminal-line">
              <span className="terminal-prompt">{PROMPT}</span>
              <span className="terminal-input-wrap">
                <input
                  ref={inputRef}
                  type="text"
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  onKeyDown={handleKeyDown}
                  className="terminal-input"
                  autoCapitalize="off"
                  autoCorrect="off"
                  autoComplete="off"
                  autoFocus
                  spellCheck={false}
                  aria-label="Terminal command input"
                />
              </span>
            </label>
          </form>
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
};

export default TerminalShell;
