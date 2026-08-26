import { creditos } from "../data/creditos";
import "./About.css";

function About({ fecharCreditos }) {
  return (
    <div className="about">
      <div className="about-content">
        <h2>Sobre</h2>

        <p>
          Advergame de sobremesas desenvolvido para fins acadêmicos.
        </p>

        <h3>Créditos das imagens</h3>

        {creditos.map((credito) => (
          <div className="credito" key={credito.arquivo}>
            <h4>{credito.nome}</h4>

            <p>
              Fonte: {credito.fonte}
            </p>

            <a
              href={credito.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver imagem original
            </a>
          </div>
        ))}

        <button onClick={fecharCreditos}>
          Fechar
        </button>
      </div>
    </div>
  );
}

export default About;