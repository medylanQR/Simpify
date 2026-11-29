import React, { useState } from 'react';
import {
  Check,
  ArrowUpRight,
  Smartphone,
  FileText,
  ShoppingBag,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { APP_REGISTER_URL } from '../config/appLinks';

export default function PricingROI() {
  const [selectedModules, setSelectedModules] = useState(['facturacion']);
  const [businessScale, setBusinessScale] = useState('crecimiento');
  const [monthlyDocs, setMonthlyDocs] = useState(400);
  const [contactData, setContactData] = useState({
    nombre: '',
    empresa: '',
    telefono: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleModule = (id) => {
    if (selectedModules.includes(id)) {
      if (selectedModules.length > 1) {
        setSelectedModules(selectedModules.filter((m) => m !== id));
      }
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  const selectFullSuite = () => {
    setSelectedModules(['facturacion', 'pos', 'sinpe']);
  };

  const monthlyHoursSaved = Math.max(4, Math.round((monthlyDocs * 2.5) / 60));

  const modulesInfo = [
    {
      id: 'facturacion',
      name: 'Simpify Facturación',
      badge: 'Plataforma principal',
      subtitle: 'Facturación Electrónica y Control Tributario',
      icon: FileText,
      desc: 'Emisión ágil ante el Ministerio de Hacienda, recepción y aceptación de comprobantes de proveedores, cotizaciones, facturación recurrente, gestión multi-empresa y reportes contables.',
      deliverables: [
        'Facturas, tiquetes, notas y recibos de pago',
        'Control de gastos y aceptación de proveedores',
        'Gestión multi-empresa, sucursales y permisos',
        'Reportes listos para declaraciones D-104 y D-151',
      ],
    },
    {
      id: 'pos',
      name: 'Simpify POS',
      badge: 'Módulo complementario',
      subtitle: 'Punto de Venta y Control de Cajas',
      icon: ShoppingBag,
      desc: 'Módulo adicional para empresas con puntos de venta físicos. Control de cajas por sucursal, tiquetes térmicos, operación continua sin internet y cierres consolidados.',
      deliverables: [
        'Cajas rápidas para una o varias sucursales',
        'Operación en contingencia sin conexión a internet',
        'Impresión de tiquetes térmicos en mostrador',
        'Arqueo consolidado (efectivo, tarjeta y transferencia)',
      ],
    },
    {
      id: 'sinpe',
      name: 'Simpify SINPE',
      badge: 'Módulo complementario',
      subtitle: 'Control y Conciliación SINPE Móvil',
      icon: Smartphone,
      desc: 'Módulo adicional para verificar automáticamente transferencias recibidas por SINPE Móvil, evitar comprobantes alterados y habilitar consulta segura para cajeros.',
      deliverables: [
        'Verificación automática contra confirmaciones bancarias',
        'Consulta para cajeros sin exponer cuentas bancarias',
        'Historial organizado por cliente y período',
        'Exportación limpia para cierres contables',
      ],
    },
  ];

  const scales = [
    {
      id: 'crecimiento',
      label: 'Empresa en crecimiento',
      detail: '1 razón social • Equipo administrativo',
    },
    {
      id: 'consolidada',
      label: 'Empresa consolidada',
      detail: 'Múltiples usuarios • Varias sucursales',
    },
    {
      id: 'corporativo',
      label: 'Grupo empresarial / Corporación',
      detail: 'Varias razones sociales • Integración ERP',
    },
  ];

  const handleRequestQuote = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      aria-labelledby="planes-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16"
    >
      {/* Header Editorial */}
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-3">
          Planes Empresariales a la Medida
        </p>
        <h1 id="planes-heading" className="text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight">
          Configure la plataforma según el tamaño y estructura de su empresa
        </h1>
        <p className="text-base text-slate-600 mt-3 leading-relaxed">
          Estructura comercial clara sin cobros ocultos que escala por volumen, sucursales o razones sociales. Incluye puesta en marcha acompañada, soporte directo en Costa Rica y actualizaciones normativas de Hacienda sin recargos sorpresa.
        </p>
      </div>

      {/* Main Configurator Grid */}
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: Module Selection & Scale */}
        <div className="lg:col-span-7 space-y-8">
          {/* Step 1: Select Modules */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#0F172A]">
                1. Seleccione los módulos para su operación
              </h2>
              <button
                type="button"
                onClick={selectFullSuite}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
              >
                Incluir plataforma + módulos complementarios
              </button>
            </div>

            <div className="space-y-3.5">
              {modulesInfo.map((mod) => {
                const Icon = mod.icon;
                const isSelected = selectedModules.includes(mod.id);
                return (
                  <div
                    key={mod.id}
                    onClick={() => toggleModule(mod.id)}
                    className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#0F172A] shadow-[0_8px_30px_rgb(15,23,42,0.06)]'
                        : 'bg-white/60 border-slate-200/90 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isSelected
                              ? 'bg-[#0F172A] text-[#10B981]'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-[#0F172A]">{mod.name}</h3>
                            <span
                              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                                mod.id === 'facturacion'
                                  ? 'bg-[#0F172A] text-[#10B981]'
                                  : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                              }`}
                            >
                              {mod.badge}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-slate-500 mt-0.5">{mod.subtitle}</p>
                          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                            {mod.desc}
                          </p>

                          {isSelected && (
                            <div className="grid sm:grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-100">
                              {mod.deliverables.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-2 text-xs text-slate-600"
                                >
                                  <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 mt-1 ${
                          isSelected
                            ? 'bg-[#10B981] border-[#10B981] text-[#0F172A]'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Business Size */}
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[#0F172A]">
              2. Estructura de su organización
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {scales.map((s) => {
                const active = businessScale === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setBusinessScale(s.id)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0F172A] text-white border-[#0F172A]'
                        : 'bg-white text-[#0F172A] border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="text-xs font-semibold leading-snug">{s.label}</p>
                    <p
                      className={`text-[11px] mt-1.5 ${
                        active ? 'text-emerald-400' : 'text-slate-400'
                      }`}
                    >
                      {s.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Custom Proposal Summary & Direct Request */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-7 shadow-[0_8px_30px_rgb(15,23,42,0.05)] sticky top-28 space-y-6">
          <div className="border-b border-slate-100 pb-5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600">
              Resumen de Configuración
            </span>
            <h2 className="text-xl font-bold text-[#0F172A] mt-1">
              Solicitar propuesta y presentación ejecutiva
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Un asesor en Costa Rica preparará un plan acorde con su volumen de comprobantes, sucursales y requerimientos contables.
            </p>
          </div>

          {/* Selected tags */}
          <div className="space-y-2">
            <span className="text-xs font-medium text-slate-500 block">
              Módulos seleccionados ({selectedModules.length}):
            </span>
            <div className="flex flex-wrap gap-2">
              {selectedModules.map((id) => {
                const m = modulesInfo.find((x) => x.id === id);
                return (
                  <span
                    key={id}
                    className="px-3 py-1 rounded-lg bg-slate-100 text-[#0F172A] text-xs font-semibold"
                  >
                    {m?.name}
                  </span>
                );
              })}
            </div>
          </div>

          {submitted ? (
            <div className="p-5 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-2 text-center">
              <CheckCircle2 className="w-8 h-8 text-[#10B981] mx-auto" aria-hidden="true" />
              <h3 className="text-sm font-bold text-[#0F172A]">
                Solicitud registrada correctamente
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Recibimos la configuración solicitada para <strong>{contactData.empresa || 'su empresa'}</strong>. Nos pondremos en contacto al <strong>{contactData.telefono}</strong> para coordinar su propuesta.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-emerald-700 underline pt-2 cursor-pointer"
              >
                Editar configuración
              </button>
            </div>
          ) : (
            <form onSubmit={handleRequestQuote} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-600 block mb-1.5">
                  Nombre y cargo
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Andrés Morales — Gerencia Financiera"
                  value={contactData.nombre}
                  onChange={(e) => setContactData({ ...contactData, nombre: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0F172A]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 block mb-1.5">
                  Nombre de la empresa o grupo empresarial
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Grupo Industrial del Valle S.A."
                  value={contactData.empresa}
                  onChange={(e) => setContactData({ ...contactData, empresa: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0F172A]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 block mb-1.5">
                  Teléfono o WhatsApp corporativo
                </label>
                <input
                  type="text"
                  required
                  placeholder="+506 8888-8888"
                  value={contactData.telefono}
                  onChange={(e) => setContactData({ ...contactData, telefono: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0F172A]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Solicitar propuesta a medida</span>
                <ArrowUpRight className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
              </button>
              <a
                href={APP_REGISTER_URL}
                className="w-full py-3 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-50 text-emerald-900 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <span>O activar prueba gratuita de 14 días</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
              </a>
            </form>
          )}
        </div>
      </div>

      {/* Clean Operational Impact Estimator */}
      <div className="bg-white rounded-2xl p-8 border border-slate-200/90 grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Clock className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
            <span>Eficiencia en administración y cierre contable</span>
          </div>
          <h2 className="text-xl font-bold text-[#0F172A]">
            ¿Cuántas horas operativas ahorra su equipo cada mes?
          </h2>
          <p className="text-sm text-slate-600">
            Indique el volumen mensual aproximado de comprobantes emitidos y recibidos por su empresa:
          </p>
          <div className="pt-2 max-w-md">
            <div className="flex justify-between text-xs font-semibold mb-2">
              <span className="text-slate-500">Volumen mensual estimado</span>
              <span className="font-mono text-[#0F172A]">
                {monthlyDocs.toLocaleString('es-CR')} comprobantes / mes
              </span>
            </div>
            <input
              type="range"
              aria-label="Volumen mensual estimado de comprobantes"
              min="50"
              max="3000"
              step="50"
              value={monthlyDocs}
              onChange={(e) => setMonthlyDocs(Number(e.target.value))}
              className="w-full accent-[#0F172A] cursor-pointer"
            />
          </div>
        </div>

        <div className="md:col-span-5 bg-[#F8FAFC] p-6 rounded-xl border border-slate-200/80 flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 block">
              Ahorro estimado en gestión y cierre mensual
            </span>
            <p className="text-3xl font-bold text-[#0F172A] font-mono mt-1">
              {monthlyHoursSaved} horas / mes
            </p>
            <span className="text-xs text-emerald-700 font-medium mt-1 block">
              Menos digitación manual y reportes listos para su contador
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
