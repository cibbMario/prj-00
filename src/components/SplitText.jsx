export default function SplitText({
  text,
  mode = "words",
  className = "",
  itemClassName = "split-item",
}) {
  if (mode === "chars") {
    const words = text.split(" ");
    return (
      <span className={className} aria-label={text}>
        {words.map((word, wIdx) => (
          <span
            key={wIdx}
            className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0"
            aria-hidden="true"
          >
            {word.split("").map((char, cIdx) => (
              <span
                key={cIdx}
                className="inline-block overflow-hidden align-bottom"
              >
                <span className={`inline-block ${itemClassName}`}>{char}</span>
              </span>
            ))}
          </span>
        ))}
      </span>
    );
  }

  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={idx}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
          aria-hidden="true"
        >
          <span className={`inline-block ${itemClassName}`}>{word}</span>
        </span>
      ))}
    </span>
  );
}
