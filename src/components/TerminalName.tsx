type Props = {
  text: string;
  prompt?: string;
  caret?: boolean;
};

export default function TerminalName({ text, prompt, caret = false }: Props) {
  return (
    <span className="terminal-name">
      {prompt ? <span className="terminal-name-prompt">{prompt}</span> : null}
      <span>{text}</span>
      {caret ? <span className="terminal-name-caret" aria-hidden="true" /> : null}
    </span>
  );
}
