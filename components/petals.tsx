/** Lluvia de pétalos en CSS, sin video ni GIF; decorativa, sin bloquear botones. */
const colors = ['#fff2f0', '#f9d4df', '#d0ddea', '#f4ebe2', '#d9c2d9', '#bdd7e5'];
const petals = Array.from({ length: 36 }, (_, i) => {
  const size = 13 + (i * 7) % 13;
  return {
    left: `${(i * 61 + 8) % 98}%`,
    delay: `${-((i * 11 + 3) % 23)}s`,
    duration: `${14 + ((i * 7) % 11)}s`,
    size: `${size}px`,
    drift: `${-125 + ((i * 71) % 251)}px`,
    petal: colors[i % colors.length],
    alpha: `${0.56 + (i % 4) * 0.08}`,
  };
});

export default function Petals() {
  return <div aria-hidden="true" className="wedding-petals">
    {petals.map((petal,i) => <span key={i} className="wedding-petal" style={{
      left: petal.left,
      animationDelay: petal.delay,
      animationDuration: petal.duration,
      width: petal.size,
      height: `calc(${petal.size} * 1.48)`,
      ['--drift' as string]: petal.drift,
      ['--petal-color' as string]: petal.petal,
      ['--petal-opacity' as string]: petal.alpha,
    }}/>)}
  </div>;
}
