import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import TerminalShell from "#components/terminal/TerminalShell";

const Terminal = () => {
  return (
    <>
      <div id="window-header">
        <WindowControls target="terminal" />
        <h2>Terminal</h2>
      </div>
      <TerminalShell />
    </>
  );
};

const TerminalWindow = WindowWrapper(Terminal, "terminal");

export default TerminalWindow;
