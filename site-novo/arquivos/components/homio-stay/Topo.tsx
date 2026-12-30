// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * O topo: o título, a frase que diz o que é a Homio Stay, os dois botões (os planos e
 * como funciona) e, embaixo, a maquete da pousada.
 *
 * A maquete é enfeite (aria-hidden). A imagem está no HTML; o modelo em 3D entra por cima
 * dela depois que a página carregou (interface/maquete.js).
 */
const Topo: React.FC = () => {
  const t = useTextos(HOMIO_STAY).topo;

  return (
    <section className="hero cena-escura" id="topo" aria-labelledby="hero-titulo">
      <div className="container hero__texto">
        <h1 className="titulo" id="hero-titulo" data-adaptar="">
          <span className="titulo__linha">{t.titulo1}</span>{' '}
          <span className="titulo__linha">{t.titulo2} <em className="grifo">{t.grifo}</em></span>
        </h1>
        <p className="hero__sub" data-adaptar="">{t.subtitulo}</p>
        <div className="hero__acoes" data-adaptar="">
          <a href="#planos" className="btn btn--primary btn--grande">{t.botao}</a>{' '}
          <a href="#plataforma" className="btn btn--contorno btn--grande">
            {t.botaoComo}{' '}
            <svg className="btn__seta btn__seta--baixo" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </a>
        </div>
      </div>
      <div className="palco palco--topo" data-cena="topo" data-maquete="/homio-stay/maquete.js" aria-hidden="true">
        <picture className="palco__foto"><source media="(max-width: 640px)" srcSet="/homio-stay/topo-780.webp" /><img src="/homio-stay/topo-1600.webp" width="1600" height="660" alt="" /></picture>
      </div>
    </section>
  );
};

export default Topo;
