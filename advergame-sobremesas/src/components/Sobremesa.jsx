function Sobremesa({ x, velocidade, aoClicar, aoTerminar }) {
  return (
    <div
      className="sobremesa"
      style={{
        left: `${x}%`,
        animationDuration: `${velocidade}s`,
      }}
      onClick={aoClicar}
      onAnimationEnd={aoTerminar}
    >
      🍩
    </div>
  );
}

export default Sobremesa;