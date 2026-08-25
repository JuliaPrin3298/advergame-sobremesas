function Sobremesa({ x, velocidade }) {
  return (
    <div
      className="sobremesa"
      style={{
        left: `${x}%`,
        animationDuration: `${velocidade}s`,
      }}
    >
      🍩
    </div>
  );
}

export default Sobremesa;