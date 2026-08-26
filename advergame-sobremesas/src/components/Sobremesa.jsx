function Sobremesa({ x, velocidade, imagem, aoClicar, aoTerminar }) {
  return (
    <img
      src={imagem}
      alt="Sobremesa"
      className="sobremesa"
      style={{
        left: `${x}%`,
        animationDuration: `${velocidade}s`,
      }}
      onClick={aoClicar}
      onAnimationEnd={aoTerminar}
    />
  );
}

export default Sobremesa;