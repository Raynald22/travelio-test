interface StarRatingProps {
  rating: number | null;
}

export default function StarRating({ rating }: StarRatingProps) {
  if (rating === null || rating === undefined) {
    return <span className="text-xs text-brown-muted italic">No rating</span>;
  }

  const percentage = (rating / 5) * 100;

  return (
    <div className="flex items-center gap-1.5">
      <div className="relative inline-block whitespace-nowrap text-base leading-none">
        <span style={{ color: "#D1D5DB", letterSpacing: "2px" }}>
          {"★★★★★"}
        </span>

        <span
          className="absolute top-0 left-0 overflow-hidden"
          style={{
            width: `${percentage}%`,
            color: "#F59E0B",
            letterSpacing: "2px",
          }}
        >
          {"★★★★★"}
        </span>
      </div>
      <span className="text-xs text-brown-muted">{rating.toFixed(1)}</span>
    </div>
  );
}
