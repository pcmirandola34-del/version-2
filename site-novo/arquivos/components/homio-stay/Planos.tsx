// Gerado do index.html do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).

import React from 'react';
import { useTextos } from '../../i18n';
import { HOMIO_STAY } from '../../i18n/homioStay';

/**
 * Os três planos, com preço por mês e por ano, o que cada um inclui, o que vem com qualquer
 * um deles e o onboarding assistido.
 *
 * O botão de cada plano abre o checkout do Aura for Stay em outra aba: é onde a
 * contratação acontece hoje. Os preços são os publicados lá.
 */
const Planos: React.FC = () => {
  const t = useTextos(HOMIO_STAY).planos;

  return (
    <section className="secao planos" id="planos" aria-labelledby="planos-titulo">
      <div className="container">
        <div className="secao__topo" data-adaptar="">
          <p className="tarja" data-revelar="">{t.tarja}</p>
          <h2 id="planos-titulo" data-revelar="desfoque">{t.titulo} <em className="grifo">{t.grifo}</em></h2>
          <p className="secao__intro" data-revelar="">{t.intro}</p>
        </div>

        <ul className="planos__lista" role="list" data-adaptar="">
          <li className="plano" data-revelar="">
            <h3 className="plano__nome">{t.start.nome}</h3>
            <p className="plano__para">{t.start.para}</p>
            <p className="plano__preco"><span className="plano__moeda">{t.moeda}</span> <span className="plano__valor">147</span> <span className="plano__ciclo">{t.ciclo}</span></p>
            <p className="plano__anual">{t.start.anual} <strong>{t.start.economia}</strong></p>
            <a href="https://www.auraforstay.com.br/checkout?plano=start" className="btn btn--contorno plano__botao" target="_blank" rel="noopener">{t.start.botao}<span className="visualmente-oculto">{t.noCheckout}</span></a>
            <p className="plano__inclui">{t.inclui}</p>
            <ul className="plano__itens" role="list">
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[0]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[1]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[2]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[3]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[4]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[5]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.start.itens[6]}</li>
            </ul>
          </li>

          <li className="plano plano--destaque" data-revelar="">
            <p className="plano__selo">{t.selo}</p>
            <h3 className="plano__nome">{t.core.nome}</h3>
            <p className="plano__para">{t.core.para}</p>
            <p className="plano__preco"><span className="plano__moeda">{t.moeda}</span> <span className="plano__valor">247</span> <span className="plano__ciclo">{t.ciclo}</span></p>
            <p className="plano__anual">{t.core.anual} <strong>{t.core.economia}</strong></p>
            <a href="https://www.auraforstay.com.br/checkout?plano=core" className="btn btn--primary plano__botao" target="_blank" rel="noopener">{t.core.botao}<span className="visualmente-oculto">{t.noCheckout}</span></a>
            <p className="plano__inclui">{t.inclui}</p>
            <ul className="plano__itens" role="list">
              <li className="plano__tudo"><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.core.itens[0]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.core.itens[1]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.core.itens[2]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.canais} <span className="plano__mais">{t.canaisPreco}</span></li>
            </ul>
          </li>

          <li className="plano" data-revelar="">
            <h3 className="plano__nome">{t.max.nome}</h3>
            <p className="plano__para">{t.max.para}</p>
            <p className="plano__preco"><span className="plano__moeda">{t.moeda}</span> <span className="plano__valor">397</span> <span className="plano__ciclo">{t.ciclo}</span></p>
            <p className="plano__anual">{t.max.anual} <strong>{t.max.economia}</strong></p>
            <a href="https://www.auraforstay.com.br/checkout?plano=max" className="btn btn--contorno plano__botao" target="_blank" rel="noopener">{t.max.botao}<span className="visualmente-oculto">{t.noCheckout}</span></a>
            <p className="plano__inclui">{t.inclui}</p>
            <ul className="plano__itens" role="list">
              <li className="plano__tudo"><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[0]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[1]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[2]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[3]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[4]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.max.itens[5]}</li>
              <li><svg className="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.canais} <span className="plano__mais">{t.canaisPreco}</span></li>
            </ul>
          </li>
        </ul>

        {/* O que vem com qualquer plano: prazo, migração, suporte e contrato */}
        <ul className="garantias" role="list" data-adaptar="">
          <li className="garantia" data-revelar="">
            <div className="garantia__cena cena cena--prazo" aria-hidden="true">
              <svg viewBox="0 0 320 150">
                <circle className="c-folha c-aro" cx="104" cy="75" r="50" />
                <path className="c-traco" d="M104 33v6M146 75h-6M104 117v-6M62 75h6" />
                <path className="c-hora c-traco" d="M104 75V54" />
                <path className="c-volta c-ponteiro" d="M104 75V43" />
                <circle className="c-tinta" cx="104" cy="75" r="4.5" />
                <rect className="c-folha" x="186" y="28" width="112" height="94" rx="13" />
                <path className="c-traco" d="M202 53l11-9 11 9v12h-22z" />
                <path className="c-linha c-grosso" d="M237 50h44M237 62h28" />
                <rect className="c-cela" x="212" y="79" width="60" height="30" rx="15" />
                <rect className="c-ligada c-ok" x="212" y="79" width="60" height="30" rx="15" />
                <circle className="c-chave c-claro" cx="257" cy="94" r="11" />
              </svg>
            </div>
            <h3>{t.prazo.titulo}</h3>
            <p>{t.prazo.texto}</p>
          </li>
          <li className="garantia" data-revelar="">
            <div className="garantia__cena cena cena--migracao" aria-hidden="true">
              <svg viewBox="0 0 320 150">
                <rect className="c-velho" x="26" y="25" width="96" height="100" rx="13" />
                <path className="c-linha c-grosso" d="M44 51h60M44 75h60M44 99h60" />
                <path className="c-seta" d="M147 75h26M164 66l9 9-9 9" />
                <rect className="c-roxo" x="198" y="25" width="96" height="100" rx="13" />
                <path className="c-dado c-dado--1" d="M216 51h60" />
                <path className="c-dado c-dado--2" d="M216 75h60" />
                <path className="c-dado c-dado--3" d="M216 99h60" />
                <g className="c-pronto"><circle className="c-ok c-recorte" cx="290" cy="30" r="15" /><path className="c-visto" d="M283 30.5l5 5 9-10" /></g>
              </svg>
            </div>
            <h3>{t.migracao.titulo}</h3>
            <p>{t.migracao.texto}</p>
          </li>
          <li className="garantia" data-revelar="">
            <div className="garantia__cena cena cena--suporte" aria-hidden="true">
              <svg viewBox="0 0 320 150">
                <g className="c-fala c-fala--1 c-fala--dir"><path className="c-roxo" d="M154 100H278a12 12 0 0 1 12 12v14q1 6 7 8H154a12 12 0 0 1-12-12v-10a12 12 0 0 1 12-12z" /><path className="c-branco" d="M158 112h112M158 123h62" /><path className="c-lido" d="M263 122l3.5 3.5 6-7M270 125l.5.5 6-7" /></g>
                <g className="c-fala c-fala--2 c-fala--esq"><path className="c-folha" d="M42 100H184a12 12 0 0 1 12 12v10a12 12 0 0 1-12 12H23q6-2 7-8v-14a12 12 0 0 1 12-12z" /><path className="c-linha c-grosso" d="M47 112h130M47 123h78" /></g>
                <g className="c-fala c-fala--3 c-fala--dir"><path className="c-roxo" d="M188 100H278a12 12 0 0 1 12 12v14q1 6 7 8H188a12 12 0 0 1-12-12v-10a12 12 0 0 1 12-12z" /><path className="c-branco" d="M192 112h84M192 123h46" /><path className="c-lido" d="M263 122l3.5 3.5 6-7M270 125l.5.5 6-7" /></g>
                <g className="c-fala c-fala--4 c-fala--esq"><path className="c-folha" d="M42 100H158a12 12 0 0 1 12 12v10a12 12 0 0 1-12 12H23q6-2 7-8v-14a12 12 0 0 1 12-12z" /><path className="c-linha c-grosso" d="M47 112h104M47 123h62" /></g>
                <g className="c-escreve c-escreve--dir"><path className="c-roxo" d="M238 100h40a12 12 0 0 1 12 12v14q1 6 7 8h-59a12 12 0 0 1-12-12v-10a12 12 0 0 1 12-12z" /><circle className="c-digita c-digita--1 c-tinta" cx="245" cy="118" r="3.6" /><circle className="c-digita c-digita--2 c-tinta" cx="258" cy="118" r="3.6" /><circle className="c-digita c-digita--3 c-tinta" cx="271" cy="118" r="3.6" /></g>
                <g className="c-escreve c-escreve--esq"><path className="c-folha" d="M42 100h40a12 12 0 0 1 12 12v10a12 12 0 0 1-12 12H23q6-2 7-8v-14a12 12 0 0 1 12-12z" /><circle className="c-digita c-digita--1 c-tinta" cx="49" cy="118" r="3.6" /><circle className="c-digita c-digita--2 c-tinta" cx="62" cy="118" r="3.6" /><circle className="c-digita c-digita--3 c-tinta" cx="75" cy="118" r="3.6" /></g>
              </svg>
            </div>
            <h3>{t.suporte.titulo}</h3>
            <p>{t.suporte.texto}</p>
          </li>
          <li className="garantia" data-revelar="">
            <div className="garantia__cena cena cena--contrato" aria-hidden="true">
              <svg viewBox="0 0 320 150">
                <path className="c-arco" d="M72 68V47a24 24 0 0 1 48 0v21" />
                <rect className="c-roxo" x="54" y="66" width="84" height="62" rx="15" />
                <path className="c-branco" d="M96 90v14" />
                <rect className="c-folha" x="188" y="28" width="94" height="96" rx="12" />
                <path className="c-visto c-visto--azul c-assina" d="M217 87l13 13 24-26" />
                <path className="c-pagina c-cela" d="M202 62h14v11h-14zM228 62h14v11h-14zM254 62h14v11h-14zM202 81h14v11h-14zM228 81h14v11h-14zM254 81h14v11h-14zM202 100h14v11h-14zM228 100h14v11h-14z" />
                <path className="c-lilas" d="M200 28h70a12 12 0 0 1 12 12v13h-94V40a12 12 0 0 1 12-12z" />
                <path className="c-traco" d="M212 21v13M258 21v13" />
              </svg>
            </div>
            <h3>{t.contrato.titulo}</h3>
            <p>{t.contrato.texto}</p>
          </li>
        </ul>

        <div className="planos__pe" data-adaptar="">
          <div className="onboarding" data-revelar="">
            <div className="onboarding__texto">
              <h3>{t.onboarding.titulo} <span>{t.onboarding.taxa}</span></h3>
              <p>{t.onboarding.texto}</p>
            </div>
            <p className="onboarding__preco">{t.onboarding.preco}</p>
          </div>
          <p className="planos__nota" data-revelar=""><strong>{t.nota1}</strong> {t.nota2}</p>
        </div>
      </div>
    </section>
  );
};

export default Planos;
