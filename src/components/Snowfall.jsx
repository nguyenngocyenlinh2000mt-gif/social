const FLAKES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 4.3 + (i % 3) * 2.1) % 100}%`,
  size: 10 + (i % 5) * 3,
  duration: `${8 + (i % 6) * 2.2}s`,
  delay: `-${(i * 1.3) % 12}s`,
  opacity: 0.35 + (i % 4) * 0.14,
  symbol: i % 3 === 0 ? "❄" : i % 3 === 1 ? "❅" : "•",
}));

function Snowfall() {
  return (
    <div className="snowfall-layer" aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
          }}
        >
          {flake.symbol}
        </span>
      ))}
    </div>
  );
}

export default Snowfall;
