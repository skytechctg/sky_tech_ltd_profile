const HighlightedText = ({ text }: { text: string }) => {
  const parts = text.split(/(AI automation|AI Automation|AI-powered|\bAI\b)/g);

  return (
    <>
      {parts.map((part, index) =>
        part === "AI automation" ||
        part === "AI Automation" ||
        part === "AI-powered" ||
        part === "AI" ? (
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
