// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * As reservas diretas, numa faixa escura: a conta da comissão e o site próprio.
 *
 * A conta parte de uma diária de R$ 1.000 com 15% de comissão, escrita no HTML: sem
 * JavaScript ela se lê inteira. Com ele, o controle muda a diária e as barras e os
 * valores seguem (interface/conta.js). Por isso o controle leva defaultValue.
 */
const Reservas: React.FC = () => {
  const t = useTextos(HOMIO_STAY).reservas;

  return (
    <section className="secao diferenciais cena-escura" id="reservas" aria-labelledby="reservas-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="reservas-titulo" data-revelar="desfoque">{t.titulo} <em className="grifo">{t.grifo}</em></h2>
          <p className="diferenciais__frase" data-revelar="">{t.frase}</p>
        </div>

        <div className="conta" data-revelar="">
          <div className="conta__topo">
            <p className="conta__pergunta">{t.conta.pergunta} <output className="conta__diaria" htmlFor="conta-diaria">{t.conta.diaria}</output></p>
            <label className="conta__controle" htmlFor="conta-diaria">
              <span className="conta__rotulo">{t.conta.rotulo}</span>{' '}
              <input className="conta__faixa" id="conta-diaria" type="range" min="150" max="4000" step="10" defaultValue="1000" />
            </label>
          </div>
          <div className="conta__vias">
            <div className="conta__via conta__via--ota">
              <p className="conta__nome">{t.conta.ota} <span>{t.conta.otaPorExtenso}</span></p>
              <div className="conta__barra" aria-hidden="true"><i className="conta__parte conta__parte--ota" /><i className="conta__parte conta__parte--voce" /></div>
              <dl className="conta__valores">
                <div><dt>{t.conta.paraVoce}</dt><dd className="conta__voce">{t.conta.voce}</dd></div>
                <div><dt>{t.conta.paraOta}</dt><dd><span className="conta__ota">{t.conta.comissao}</span> <span className="conta__taxa">{t.conta.taxa}</span></dd></div>
              </dl>
            </div>
            <div className="conta__via conta__via--direta">
              <p className="conta__nome">{t.conta.direta}</p>
              <div className="conta__barra" aria-hidden="true"><i className="conta__parte conta__parte--ganho" /><i className="conta__parte conta__parte--voce" /></div>
              <dl className="conta__valores">
                <div><dt>{t.conta.paraVoce}</dt><dd className="conta__direta">{t.conta.diaria}</dd></div>
              </dl>
            </div>
          </div>
          <p className="conta__fecho">{t.conta.fecho} <a href="#planos">{t.conta.link}</a></p>
        </div>

        <div className="motor dif" data-revelar="">
          <div className="dif__sinal cena cena--site" aria-hidden="true">
            <svg viewBox="0 0 320 150">
              <rect className="c-folha" x="52" y="14" width="216" height="122" rx="12" />
              <path className="c-linha" d="M52 37h216" />
              <path className="c-apagado" d="M66 25.5h.01M75 25.5h.01M84 25.5h.01" />
              <path className="c-linha c-grosso" d="M102 25.5h104" />
              <rect className="c-cela" x="66" y="50" width="82" height="72" rx="8" />
              <circle className="c-azul" cx="130" cy="66" r="6" />
              <path className="c-violeta" d="M66 112l24-30 16 19 10-11 32 28a8 8 0 0 1-8 4H74a8 8 0 0 1-8-8z" />
              <path className="c-linha c-grosso" d="M162 57h88M162 70h62" />
              <g className="c-botao"><rect className="c-roxo" x="162" y="86" width="92" height="32" rx="9" /><text className="c-letra c-letra--botao" x="208" y="106.5">{t.artes[0]}</text></g>
              <g className="c-feito"><circle className="c-ok c-recorte" cx="254" cy="86" r="14" /><path className="c-visto" d="M247.5 86.5l4.5 4.5 8.5-9" /></g>
              <path className="c-cursor" d="M224 107l4 20 5-6.5 8-.5z" />
            </svg>
          </div>
          <div className="motor__texto">
            <h3>{t.site.titulo}</h3>
            <p>{t.site.texto}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservas;
