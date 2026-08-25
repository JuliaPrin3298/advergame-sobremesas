function Sobremesa({ x, velocidade, aoClicar }) {
  return (
    <div
      className="sobremesa"
      style={{
        left: `${x}%`,
        animationDuration: `${velocidade}s`,
      }}
      onClick={aoClicar}
    >
      🍩
    </div>
  );
}

export default Sobremesa;