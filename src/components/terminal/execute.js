const getMatchedCommand = (input, commands) => {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return null;

  return Object.keys(commands)
    .sort((left, right) => right.length - left.length)
    .find(
      (commandName) =>
        normalized === commandName || normalized.startsWith(`${commandName} `),
    );
};

export const executeCommand = (input, commands) => {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const matchedCommand = getMatchedCommand(trimmed, commands);
  if (!matchedCommand) {
    return {
      input: trimmed,
      output: [`command not found: ${trimmed}`],
    };
  }

  const argsString = trimmed.slice(matchedCommand.length).trim();
  const args = argsString ? argsString.split(/\s+/) : [];
  const result = commands[matchedCommand].execute({
    input: trimmed,
    args,
    argsString,
  });

  return {
    input: trimmed,
    output: result?.output ?? [],
    clear: result?.clear ?? false,
  };
};
