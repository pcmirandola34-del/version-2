// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * Dois depoimentos de clientes.
 *
 * A fala de cada um está palavra por palavra, e eles dizem "Aura", o nome que o produto
 * tinha: não mudar o texto em português. A nota dos planos explica o nome.
 */
const Depoimento: React.FC = () => {
  const t = useTextos(HOMIO_STAY).depoimento;

  return (
    <section className="secao falas" id="depoimento" aria-labelledby="depoimento-titulo">
      <div className="container">
        <h2 className="falas__titulo" id="depoimento-titulo" data-revelar="">{t.mudou}</h2>
        <div className="falas__grade" data-adaptar="">
          <figure className="depoimento depoimento--grande" data-revelar="">
            <svg className="depoimento__aspas" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28C0 12 8 3 24 0l3 8c-8 3-11 8-11 14h12v26H0zm36 0V28C36 12 44 3 60 0l3 8c-8 3-11 8-11 14h12v26H36z" /></svg>
            <blockquote className="depoimento__fala"><p>{t.depoimentos[0].fala}</p></blockquote>
            <figcaption className="depoimento__quem">
              <span className="depoimento__foto" aria-hidden="true">{t.depoimentos[0].inicial}</span>{' '}
              <span className="depoimento__nome">{t.depoimentos[0].nome}<span>{t.depoimentos[0].cargo}</span><span className="depoimento__empresa">{t.depoimentos[0].empresa}</span></span>
            </figcaption>
          </figure>
          <figure className="depoimento depoimento--linha" data-revelar="">
            <svg className="depoimento__aspas" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28C0 12 8 3 24 0l3 8c-8 3-11 8-11 14h12v26H0zm36 0V28C36 12 44 3 60 0l3 8c-8 3-11 8-11 14h12v26H36z" /></svg>
            <blockquote className="depoimento__fala"><p>{t.depoimentos[1].fala}</p></blockquote>
            <figcaption className="depoimento__quem">
              <span className="depoimento__foto" aria-hidden="true">{t.depoimentos[1].inicial}</span>{' '}
              <span className="depoimento__nome">{t.depoimentos[1].nome}<span>{t.depoimentos[1].cargo}</span><span className="depoimento__empresa">{t.depoimentos[1].empresa}</span></span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Depoimento;
