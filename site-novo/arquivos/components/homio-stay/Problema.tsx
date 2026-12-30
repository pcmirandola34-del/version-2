// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * O problema: as cinco situações do improviso, cada uma ao lado da ferramenta que a
 * resolve, e o interruptor que apaga e acende a pousada (interface/interruptor.js). Sem
 * JavaScript ela fica acesa, com as soluções à vista.
 */
const Problema: React.FC = () => {
  const t = useTextos(HOMIO_STAY).problema;

  return (
    <section className="secao problema" id="problema" aria-labelledby="problema-titulo">
      <div className="container">
        <div className="problema__topo">
          <div className="secao__topo" data-adaptar="">
            <p className="tarja" data-revelar="">{t.tarja}</p>
            <h2 id="problema-titulo" data-revelar="desfoque">{t.titulo} <em className="grifo">{t.grifo}</em></h2>
          </div>
          <div className="interruptor" data-revelar="">
            <span className="interruptor__lado interruptor__lado--sem" aria-hidden="true">{t.legenda.antes}</span>{' '}
            <button type="button" className="interruptor__botao" role="switch" aria-checked="true" aria-labelledby="interruptor-com"><i /></button>{' '}
            <span className="interruptor__lado interruptor__lado--com" id="interruptor-com">{t.legenda.depois}</span>
          </div>
        </div>

        <div className="problema__palco" aria-hidden="true" data-revelar="zoom">
          <picture className="problema__foto problema__foto--sem"><source media="(max-width: 640px)" srcSet="/homio-stay/apagada-780.webp" /><img src="/homio-stay/apagada-1600.webp" width="1600" height="660" alt="" loading="lazy" /></picture>
          <picture className="problema__foto problema__foto--com"><source media="(max-width: 640px)" srcSet="/homio-stay/acesa-780.webp" /><img src="/homio-stay/acesa-1600.webp" width="1600" height="660" alt="" loading="lazy" /></picture>
        </div>

        <ol className="pares" data-adaptar="">
          <li className="par" data-revelar="">
            <span className="par__n" aria-hidden="true">01</span>
            <p className="par__dor">{t.dores[0]}</p>
            <div className="par__saida">
              <p className="tarja">{t.saidas[0].tarja}</p>
              <p className="par__texto">{t.saidas[0].texto} <strong>{t.saidas[0].destaque}</strong></p>
            </div>
          </li>
          <li className="par" data-revelar="">
            <span className="par__n" aria-hidden="true">02</span>
            <p className="par__dor">{t.dores[1]}</p>
            <div className="par__saida">
              <p className="tarja">{t.saidas[1].tarja}</p>
              <p className="par__texto">{t.saidas[1].texto1} <strong>{t.saidas[1].destaque}</strong>{t.saidas[1].texto2}</p>
            </div>
          </li>
          <li className="par" data-revelar="">
            <span className="par__n" aria-hidden="true">03</span>
            <p className="par__dor">{t.dores[2]}</p>
            <div className="par__saida">
              <p className="tarja">{t.saidas[2].tarja}</p>
              <p className="par__texto">{t.saidas[2].texto1} <strong>{t.saidas[2].destaque}</strong> {t.saidas[2].texto2}</p>
            </div>
          </li>
          <li className="par" data-revelar="">
            <span className="par__n" aria-hidden="true">04</span>
            <p className="par__dor">{t.dores[3]}</p>
            <div className="par__saida">
              <p className="tarja">{t.saidas[3].tarja}</p>
              <p className="par__texto">{t.saidas[3].texto1} <strong>{t.saidas[3].destaque}</strong>{t.saidas[3].texto2}</p>
            </div>
          </li>
          <li className="par" data-revelar="">
            <span className="par__n" aria-hidden="true">05</span>
            <p className="par__dor">{t.dores[4]}</p>
            <div className="par__saida">
              <p className="tarja">{t.saidas[4].tarja}</p>
              <p className="par__texto">{t.saidas[4].texto1} <strong>{t.saidas[4].destaque}</strong> {t.saidas[4].texto2}</p>
            </div>
          </li>
        </ol>
        <p className="pares__fecho" data-revelar="">{t.fecho1} <strong>{t.fecho2}</strong></p>
      </div>
    </section>
  );
};

export default Problema;
