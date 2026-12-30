// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * A extranet do proprietário, na tela de um celular, e a fala de um investidor.
 *
 * A fala está palavra por palavra e diz "Aura", o nome que o produto tinha: não mudar o
 * texto em português. Os números da tela são exemplos.
 */
const Proprietario: React.FC = () => {
  const t = useTextos(HOMIO_STAY).proprietario;

  return (
    <section className="secao proprietario" id="proprietario" aria-labelledby="proprietario-titulo">
      <div className="container proprietario__grade">
        <div className="celular dif" aria-hidden="true" data-revelar="">
          {/* Os valores e a unidade são exemplos */}
          <div className="celular__corpo">
            <span className="celular__fone" />
            <div className="extranet">
              <span className="extranet__lado"><i /><i /><i /><i /><i /></span>{' '}
              <span className="extranet__tela">
                <span className="extranet__topo">
                  <span className="extranet__titulo">{t.artes[0]}</span>{' '}
                  <span className="extranet__vivo"><i />{t.artes[1]}</span>
                </span>{' '}
                <span className="extranet__quadros">
                  <span className="extranet__quadro extranet__quadro--ocupacao">
                    <span className="extranet__anel">
                      <svg viewBox="0 0 80 80"><circle className="extranet__trilho" cx="40" cy="40" r="33" /><circle className="extranet__arco" cx="40" cy="40" r="33" pathLength="100" /></svg>{' '}
                      <b>{t.artes[2]}</b>
                    </span>{' '}
                    <span className="extranet__rotulo">{t.artes[3]}</span>{' '}
                    <span className="extranet__nota">{t.artes[4]}</span>
                  </span>{' '}
                  <span className="extranet__quadro">
                    <span className="extranet__rotulo">{t.artes[5]}</span>{' '}
                    <b className="extranet__valor">{t.artes[6]}</b>{' '}
                    <span className="extranet__barras"><i /><i /><i /></span>
                  </span>{' '}
                  <span className="extranet__quadro">
                    <span className="extranet__rotulo">{t.artes[7]}</span>{' '}
                    <b className="extranet__valor">{t.artes[8]}</b>{' '}
                    <span className="extranet__pago">{t.artes[9]}</span>
                  </span>
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className="proprietario__texto" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="proprietario-titulo" data-revelar="desfoque">{t.titulo}</h2>
          <p className="secao__intro" data-revelar="">{t.texto}</p>
          <ul className="chips" role="list" data-revelar="">
            <li>{t.itens[0]}</li>
            <li>{t.itens[1]}</li>
            <li>{t.itens[2]}</li>
          </ul>
          <figure className="depoimento depoimento--linha" data-revelar="">
            <svg className="depoimento__aspas" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28C0 12 8 3 24 0l3 8c-8 3-11 8-11 14h12v26H0zm36 0V28C36 12 44 3 60 0l3 8c-8 3-11 8-11 14h12v26H36z" /></svg>
            <blockquote className="depoimento__fala"><p>{t.depoimento.fala}</p></blockquote>
            <figcaption className="depoimento__quem">
              <span className="depoimento__foto" aria-hidden="true">{t.depoimento.inicial}</span>{' '}
              <span className="depoimento__nome">{t.depoimento.nome}<span>{t.depoimento.cargo}</span><span className="depoimento__empresa">{t.depoimento.empresa}</span></span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Proprietario;
