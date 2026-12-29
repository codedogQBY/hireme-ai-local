import React from "react";

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let counter = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("`")) {
      nodes.push(
        <code key={`${keyPrefix}-${counter++}`} className="md-inline-code">
          {token.slice(1, -1)}
        </code>,
      );
    } else {
      nodes.push(
        <strong key={`${keyPrefix}-${counter++}`}>{token.slice(2, -2)}</strong>,
      );
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function Markdown({ text }: { text: string }) {
  if (!text) {
    return null;
  }
  const blocks = text.split(/```/);
  return (
    <div className="markdown">
      {blocks.map((block, blockIndex) => {
        if (blockIndex % 2 === 1) {
          const lines = block.replace(/^\w*\n/, "").trimEnd().split("\n");
          return (
            <pre key={blockIndex} className="md-code-block">
              <code>{lines.join("\n")}</code>
            </pre>
          );
        }
        return block
          .split(/\n{2,}/)
          .filter((paragraph) => paragraph.trim())
          .map((paragraph, paragraphIndex) => {
            const key = `${blockIndex}-${paragraphIndex}`;
            const lines = paragraph.split("\n");
            if (lines.every((line) => /^\s*[-*]\s+/.test(line))) {
              return (
                <ul key={key} className="md-list">
                  {lines.map((line, lineIndex) => (
                    <li key={lineIndex}>
                      {renderInline(
                        line.replace(/^\s*[-*]\s+/, ""),
                        `${key}-${lineIndex}`,
                      )}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={key}>
                {lines.map((line, lineIndex) => (
                  <React.Fragment key={lineIndex}>
                    {lineIndex > 0 && <br />}
                    {renderInline(line, `${key}-${lineIndex}`)}
                  </React.Fragment>
                ))}
              </p>
            );
          });
      })}
    </div>
  );
}
