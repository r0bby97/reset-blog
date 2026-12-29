interface ArticleContentProps {
  content: string;
}

// Zeigt den Artikeltext aus db.json mit Ueberschriften, Listen und Absaetzen
export default function ArticleContent({ content }: ArticleContentProps) {
  // Leerzeilen trennen die Bloecke. "## " ist eine Ueberschrift, "- " eine Liste
  return content.split("\n\n").map((block, index) => {
    if (block.startsWith("## ")) {
      return (
        <h2 key={index} className="mt-8 text-xl font-bold">
          {block.slice(3)}
        </h2>
      );
    }

    if (block.startsWith("- ")) {
      return (
        <ul key={index} className="mt-3 list-disc space-y-1 pl-6">
          {block.split("\n").map((line) => (
            <li key={line}>{line.slice(2)}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className="mt-3 leading-relaxed">
        {block}
      </p>
    );
  });
}
