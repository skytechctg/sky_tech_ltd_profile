const HighlightedText = ({ text }: { text: string }) => {
  const parts = text.split(/(AI automation|AI-powered|\bAI\b)/g);

  return (
    <>
      {parts.map((part, index) =>
        part === "AI automation" || part === "AI-powered" || part === "AI" ? (
          <span key={index} className="text-[#DC143C]">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
};

export default HighlightedText;
