import React, { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { SIMPIFY_FAQS } from '../data/faqs';
import { APP_REGISTER_URL, APP_LOGIN_URL } from '../config/appLinks';

export default function FaqSection() {
  const [openId, setOpenId] = useState(SIMPIFY_FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="preguntas-frecuentes"
      aria-labelledby="faq-heading"
      className="bg-[#F8FAFC] border-t border-slate-200/70 py-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-2">
            Preguntas Frecuentes
          </p>
          <h2 id="faq-heading" className="text-3xl font-bold text-[#0F172A]">
            Consultas clave sobre implementación, soporte y operación empresarial
          </h2>
          <p className="text-sm text-slate-600 mt-3 leading-relaxed">
            Respuestas directas para gerentes, directores financieros y contadores que evalúan migrar o centralizar su facturación en Costa Rica.
          </p>
        </div>

        <div className="space-y-3">
          {SIMPIFY_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border bg-white transition-all ${
                  isOpen
                    ? 'border-[#10B981]/60 ring-1 ring-[#10B981]/20 shadow-[0_10px_30px_rgb(15,23,42,0.06)]'
                    : 'border-slate-200/90 hover:border-slate-300'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-2xl"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#0F172A] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#10B981]' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="relative overflow-hidden mt-12 p-7 sm:p-9 rounded-2xl bg-[#0F172A] text-white shadow-[0_20px_50px_rgb(15,23,42,0.16)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div
            className="absolute -right-10 -bottom-14 w-64 h-64 bg-[#10B981]/25 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981]">
              Evaluación sin compromiso
            </p>
            <h3 className="text-xl font-bold text-white">
              Evalúe Simpify durante 14 días en su operación real
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Puesta en marcha acompañada, soporte directo por WhatsApp y teléfono en Costa Rica, y actualizaciones de Hacienda incluidas.
            </p>
          </div>
          <div className="relative flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={APP_REGISTER_URL}
              className="px-6 py-3 rounded-full bg-[#10B981] hover:bg-emerald-400 text-[#0F172A] font-bold text-sm inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <span>Probar 14 días gratis</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={APP_LOGIN_URL}
              className="px-5 py-3 rounded-full border border-slate-600 hover:border-slate-400 bg-white/5 text-white font-medium text-sm transition-colors"
            >
              Iniciar sesión
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
