import React, { useState } from 'react';
import {
  FileText,
  Receipt,
  Building2,
  Repeat,
  ShieldCheck,
  BarChart3,
  Smartphone,
  ShoppingBag,
  ArrowRight,
  Check,
  Minus,
  Bell,
} from 'lucide-react';
import { SimpifyLogo } from '../components/Navbar';
import FaqSection from '../components/FaqSection';
import { APP_REGISTER_URL } from '../config/appLinks';

const MOCKUP_INVOICES = [
  {
    id: 'FE-001492',
    client: 'Grupo Industrial Valle S.A.',
    detail: 'Céd. Jurídica 3-101-684210',
    initials: 'GV',
    amount: 485000,
    status: 'Aceptada',
  },
  {
    id: 'FE-001491',
    client: 'Logística Pacífico S.A.',
    detail: 'Céd. Jurídica 3-101-492018',
    initials: 'LP',
    amount: 312400,
    status: 'Aceptada',
  },
  {
    id: 'REP-000318',
    client: 'Servicios Médicos Central',
    detail: 'Recibo Electrónico de Pago',
    initials: 'SM',
    amount: 195000,
    status: 'Aplicado',
  },
];

const MOCKUP_EXPENSES = [
  {
    id: 'PRV-8841',
    client: 'Distribuidora Eléctrica CR',
    detail: 'Buzón de gastos • IVA 13%',
    initials: 'DE',
    amount: 214000,
    status: 'Confirmada',
  },
  {
    id: 'PRV-8839',
    client: 'Servicios Logísticos del Este',
    detail: 'Flete nacional • Aceptada',
    initials: 'SL',
    amount: 148500,
    status: 'Confirmada',
  },
  {
    id: 'PRV-8832',
    client: 'Consultoría Legal y Fiscal',
    detail: 'Servicios profesionales',
    initials: 'CL',
    amount: 325000,
    status: 'Pendiente',
  },
];

const MOCKUP_ENTITIES = [
  { name: 'Corporación del Valle S.A.', detail: '3 sucursales • 14 usuarios', status: 'Al día' },
  { name: 'Inversiones Pacífico Norte', detail: '2 sucursales • 6 usuarios', status: 'Al día' },
  { name: 'Servicios Técnicos Central', detail: '1 sucursal • 4 usuarios', status: 'Al día' },
  { name: 'Despacho Contable Externo', detail: 'Acceso de solo lectura', status: 'Activo' },
];

const COMPARISON_ROWS = [
  {
    area: 'Implementación y transición',
    traditional:
      'Semanas o meses de configuración, manuales complejos o riesgo de frenar la facturación diaria.',
    simpify:
      'Operando en días, no en meses. Puesta en marcha acompañada incluida: configuración ante Hacienda, consecutivos, clientes y catálogo.',
  },
  {
    area: 'Soporte y normativa fiscal',
    traditional:
      'Tickets genéricos en el extranjero, respuestas con bots o recargos inesperados por cambios tributarios.',
    simpify:
      'Soporte directo en Costa Rica por WhatsApp y teléfono con equipo local. Actualizaciones normativas de Hacienda incluidas sin recargos sorpresa.',
  },
  {
    area: 'Flujo operativo y contable',
    traditional:
      'Facturadores aislados que obligan a digitar dos veces entre ventas, gastos y hojas de cálculo.',
    simpify:
      'Flujo completo sin doble digitación: cotización → factura → cobro o recibo de pago → buzón automático de gastos → reportes D-104 y D-151.',
  },
  {
    area: 'Control corporativo y movilidad',
    traditional:
      'Permisos básicos difíciles de auditar o pantallas rígidas pensadas únicamente para escritorio.',
    simpify:
      'Control multi-empresa, sucursales y permisos por rol con trazabilidad real, ágil tanto en escritorio como en celular para gerentes y equipos en calle.',
  },
  {
    area: 'Crecimiento e integraciones',
    traditional:
      'Cobros ocultos al crecer o necesidad de cambiar de sistema cuando la empresa suma sucursales o cajas.',
    simpify:
      'Estructura comercial clara que escala por volumen, sucursales o razones sociales, con integración a su ERP actual y módulos complementarios listos cuando los necesite.',
  },
];

const CORE_CAPABILITIES = [
  {
    title: 'Flujo completo sin doble digitación',
    desc: 'Conecte en un solo recorrido cotización, factura electrónica, cobro o recibo de pago a crédito y respaldo contable, evitando reprocesos entre áreas.',
    icon: Repeat,
  },
  {
    title: 'Buzón automático de gastos de proveedores',
    desc: 'Reciba y ordene automáticamente los comprobantes de proveedores para revisarlos y aceptarlos ante Hacienda con historial listo para auditorías.',
    icon: Receipt,
  },
  {
    title: 'Cumplimiento actualizado con Hacienda',
    desc: 'Emita facturas, tiquetes, notas de crédito, notas de débito, facturas de compra y recibos electrónicos con actualizaciones normativas incluidas sin recargos.',
    icon: FileText,
  },
  {
    title: 'Control multi-empresa operando en días',
    desc: 'Centralice múltiples razones sociales, sucursales y puntos de emisión con permisos por rol, trazabilidad por usuario y operación ágil en escritorio y celular.',
    icon: Building2,
  },
  {
    title: 'Reportes financieros e integración ERP',
    desc: 'Obtenga información clara de ventas, cuentas por cobrar e impuestos lista para declaraciones D-104 y D-151, con integración directa a su ERP o sistema contable.',
    icon: BarChart3,
  },
  {
    title: 'Soporte local y puesta en marcha acompañada',
    desc: 'Nuestro equipo en Costa Rica lo acompaña por WhatsApp y teléfono desde la configuración inicial de consecutivos y catálogo hasta la operación diaria.',
    icon: ShieldCheck,
  },
];

export default function EcosystemHome({ setActiveTab }) {
  const [previewMode, setPreviewMode] = useState('comprobantes');

  const activeRows = previewMode === 'gastos' ? MOCKUP_EXPENSES : MOCKUP_INVOICES;

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION — CORPORATE INVOICING + CLEAR DIFFERENTIATION */}
      <section
        aria-labelledby="hero-heading"
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 lg:pt-20 lg:pb-32"
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Executive Editorial Copy */}
          <div className="lg:col-span-5 space-y-6 z-10">
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
              Facturación Electrónica para Costa Rica
            </p>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-[48px] font-bold text-[#0F172A] leading-[1.08]"
            >
              Facturación electrónica con control corporativo, sin la lentitud de un sistema pesado
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
              Gestione múltiples razones sociales, sucursales, gastos de proveedores y reportes contables en días, no en meses, con soporte directo en Costa Rica y puesta en marcha acompañada.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={APP_REGISTER_URL}
                className="px-7 py-3.5 rounded-full bg-[#10B981] hover:bg-emerald-500 text-white font-semibold text-sm shadow-md shadow-emerald-500/25 transition-all"
              >
                Probar 14 días gratis
              </a>

              <button
                type="button"
                onClick={() => setActiveTab('facturacion')}
                className="px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 hover:border-[#0F172A]/40 text-[#0F172A] border border-slate-300 font-semibold text-sm shadow-xs transition-all cursor-pointer"
              >
                Ver estación de facturación
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Ágil en escritorio y celular · Para empresas en crecimiento, corporaciones y despachos contables.
            </p>

            {/* Concrete Operational Differentiators */}
            <div className="pt-6 border-t border-slate-200/80">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-xs font-semibold text-[#0F172A]">
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#10B981] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>Soporte local por WhatsApp y teléfono</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#10B981] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>Puesta en marcha acompañada</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#10B981] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>Multi-empresa y roles operando en días</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#10B981] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>Actualizaciones de Hacienda sin recargos</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Dashboard Window with Vivid Emerald Blur & Deep Navy Backdrop */}
          <div className="lg:col-span-7 relative">
            {/* Vivid Emerald Glow */}
            <div
              className="absolute -left-8 -top-8 w-72 h-72 bg-[#10B981]/30 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            {/* Deep Navy Shape behind right side */}
            <div
              className="hidden sm:block absolute -right-6 -bottom-8 w-88 h-88 bg-[#0F172A] rounded-[56px] rotate-12 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative bg-white rounded-2xl border border-slate-200/80 shadow-[0_20px_60px_rgb(15,23,42,0.12)] overflow-hidden">
              {/* Top Window Controls */}
              <div className="bg-white border-b border-slate-100 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg">
                  {[
                    { id: 'comprobantes', label: 'Facturación' },
                    { id: 'gastos', label: 'Gastos' },
                    { id: 'multiempresa', label: 'Multi-empresa' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPreviewMode(tab.id)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                        previewMode === tab.id
                          ? 'bg-white text-[#0F172A] shadow-2xs'
                          : 'text-slate-500 hover:text-[#0F172A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-12 min-h-[410px]">
                {/* Left Sidebar (#0F172A) */}
                <div className="col-span-2 sm:col-span-1 bg-[#0F172A] py-5 flex flex-col items-center justify-between text-slate-400">
                  <div className="space-y-5 flex flex-col items-center">
                    <SimpifyLogo size={24} />
                    <button
                      type="button"
                      aria-label="Vista previa de Facturación Electrónica"
                      onClick={() => setPreviewMode('comprobantes')}
                      className={`p-2 rounded-lg transition-all cursor-pointer ${
                        previewMode === 'comprobantes'
                          ? 'bg-white/10 text-[#10B981]'
                          : 'hover:text-white'
                      }`}
                    >
                      <FileText className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Vista previa de Buzón de Gastos"
                      onClick={() => setPreviewMode('gastos')}
                      className={`p-2 rounded-lg transition-all cursor-pointer ${
                        previewMode === 'gastos'
                          ? 'bg-white/10 text-[#10B981]'
                          : 'hover:text-white'
                      }`}
                    >
                      <Receipt className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Vista previa de Gestión Multi-empresa"
                      onClick={() => setPreviewMode('multiempresa')}
                      className={`p-2 rounded-lg transition-all cursor-pointer ${
                        previewMode === 'multiempresa'
                          ? 'bg-white/10 text-[#10B981]'
                          : 'hover:text-white'
                      }`}
                    >
                      <Building2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div
                    className="w-6 h-6 rounded-full bg-slate-800 text-[10px] font-semibold text-slate-300 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    CR
                  </div>
                </div>

                {/* Dashboard Inner Content */}
                <div className="col-span-10 sm:col-span-11 p-5 bg-[#F8FAFC]">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-bold text-[#0F172A]">
                      {previewMode === 'comprobantes' && 'Panel Ejecutivo — Facturación Electrónica'}
                      {previewMode === 'gastos' && 'Buzón Automático de Gastos y Proveedores'}
                      {previewMode === 'multiempresa' && 'Consolidado Multi-empresa y Sucursales'}
                    </p>
                    <Bell className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  </div>

                  <div className="grid sm:grid-cols-12 gap-4">
                    {/* Left Column inside Mockup */}
                    <div className="sm:col-span-7 space-y-4">
                      <div className="bg-white p-4 rounded-xl border border-slate-200/70">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-[#0F172A]">
                            {previewMode === 'gastos'
                              ? 'Gastos Deducibles vs Facturación'
                              : 'Facturación Emitida y Cobrada'}
                          </span>
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                            Mensual ▾
                          </span>
                        </div>
                        <svg
                          viewBox="0 0 320 110"
                          className="w-full h-28 overflow-visible"
                          role="img"
                          aria-label="Gráfico comparativo de facturación mensual emitida y cobrada"
                        >
                          <defs>
                            <linearGradient id="emeraldGradClean" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                              <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M 10 95 Q 50 45, 90 68 T 175 40 T 255 52 T 310 18 L 310 100 L 10 100 Z"
                            fill="url(#emeraldGradClean)"
                          />
                          <path
                            d="M 10 95 Q 50 45, 90 68 T 175 40 T 255 52 T 310 18"
                            fill="none"
                            stroke="#10B981"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 10 98 Q 60 75, 110 80 T 195 32 T 265 65 T 310 42"
                            fill="none"
                            stroke="#0F172A"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      <div className="bg-white p-4 rounded-xl border border-slate-200/70">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-semibold text-[#0F172A]">
                            {previewMode === 'gastos'
                              ? 'Comprobantes de Proveedores'
                              : 'Comprobantes Electrónicos Recientes'}
                          </span>
                          <span className="text-[10px] text-slate-400">Hacienda al día</span>
                        </div>
                        <div className="space-y-2.5">
                          {activeRows.map((doc) => (
                            <div
                              key={doc.id}
                              className="flex items-center justify-between text-xs py-1 border-b border-slate-100 last:border-none gap-2"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 font-semibold flex items-center justify-center text-[10px] shrink-0">
                                  {doc.initials}
                                </span>
                                <div className="min-w-0">
                                  <p className="font-semibold text-[#0F172A] leading-none truncate">
                                    {doc.client}
                                  </p>
                                  <p className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">
                                    {doc.detail}
                                  </p>
                                </div>
                              </div>
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-medium shrink-0">
                                {doc.status}
                              </span>
                              <span className="font-semibold font-mono text-[#0F172A] shrink-0">
                                ₡{doc.amount.toLocaleString('es-CR')}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Column inside Mockup */}
                    <div className="sm:col-span-5 space-y-4">
                      <div className="bg-white p-4 rounded-xl border border-slate-200/70">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-semibold text-[#0F172A]">
                            Razones sociales
                          </span>
                          <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-600">
                            Grupo
                          </span>
                        </div>
                        <div className="space-y-2.5">
                          {MOCKUP_ENTITIES.map((ent) => (
                            <div
                              key={ent.name}
                              className="flex items-center justify-between text-[11px] gap-2"
                            >
                              <div className="truncate">
                                <p className="font-semibold text-[#0F172A] truncate">{ent.name}</p>
                                <p className="text-[10px] text-slate-400 truncate">{ent.detail}</p>
                              </div>
                              <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium text-[10px] shrink-0">
                                {ent.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-xl border border-slate-200/70">
                        <span className="text-xs font-medium text-slate-400 block">
                          {previewMode === 'gastos'
                            ? 'Gastos Aceptados del Mes'
                            : 'Facturado del Mes (CRC)'}
                        </span>
                        <p className="text-2xl font-bold font-mono text-[#0F172A] mt-1">
                          {previewMode === 'gastos' ? '₡3,420,500' : '₡14,850,000'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATION / COMPARISON SECTION */}
      <section
        aria-labelledby="comparativa-heading"
        className="bg-white border-t border-slate-200/70 py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-2">
              Por qué las empresas migran a Simpify
            </p>
            <h2 id="comparativa-heading" className="text-3xl font-bold text-[#0F172A]">
              Sin elegir entre un facturador limitado y un sistema pesado
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              En Costa Rica, muchas empresas quedan entre herramientas básicas que obligan a llevar controles en paralelo y sistemas rígidos que tardan meses en operar. Simpify combina orden corporativo con ejecución ágil.
            </p>
          </div>

          {/* Mobile Stacked Cards (375px-430px, vivid brand contrast & zero horizontal overflow) */}
          <div className="md:hidden space-y-4">
            {COMPARISON_ROWS.map((row) => (
              <article
                key={row.area}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_12px_32px_rgb(15,23,42,0.08)]"
              >
                <div className="px-5 py-3.5 bg-[#0F172A] flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-white">{row.area}</h3>
                </div>
                <div className="px-5 py-4 border-b border-slate-100 space-y-1.5 bg-white">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                    Facturadores tradicionales / Sistemas pesados
                  </span>
                  <div className="flex items-start gap-2.5 text-slate-500">
                    <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs leading-relaxed break-words min-w-0">
                      {row.traditional}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-4 bg-emerald-50 border-l-4 border-l-[#10B981] space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0F172A] text-[#10B981] text-[10px] font-bold uppercase tracking-wider">
                    Simpify
                  </span>
                  <div className="flex items-start gap-2.5 text-[#0F172A]">
                    <span className="w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-semibold leading-relaxed break-words min-w-0">
                      {row.simpify}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop High-Contrast 5-Row Executive Comparison Table */}
          <div className="hidden md:block rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-[0_20px_50px_rgb(15,23,42,0.09)]">
            <div className="grid grid-cols-12 bg-[#0F172A] text-white text-xs font-semibold uppercase tracking-wider">
              <div className="col-span-3 px-6 py-4 text-slate-300 flex items-center">
                Criterio operativo
              </div>
              <div className="col-span-4 px-6 py-4 text-slate-400 border-l border-slate-800 flex items-center">
                Facturadores tradicionales / Sistemas pesados
              </div>
              <div className="col-span-5 px-6 py-4 bg-[#10B981] text-[#0F172A] font-extrabold border-l border-emerald-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0F172A]" aria-hidden="true" />
                <span>Simpify</span>
              </div>
            </div>

            <div className="divide-y divide-slate-200">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.area}
                  className="grid grid-cols-12 text-sm items-stretch"
                >
                  <div className="col-span-3 px-6 py-5 bg-[#F8FAFC] font-bold text-[#0F172A] flex items-center">
                    {row.area}
                  </div>
                  <div className="col-span-4 px-6 py-5 bg-white text-slate-500 border-l border-slate-200/80 flex items-start gap-2.5">
                    <Minus
                      className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed break-words min-w-0">{row.traditional}</p>
                  </div>
                  <div className="col-span-5 px-6 py-5 bg-emerald-50/90 text-[#0F172A] border-l-2 border-l-[#10B981]/60 flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                      <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-semibold leading-relaxed break-words min-w-0">
                      {row.simpify}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE SECTION: ELECTRONIC INVOICING CAPABILITIES & BUSINESS CONTROL */}
      <section
        aria-labelledby="facturacion-core-heading"
        className="bg-[#F8FAFC] border-t border-slate-200/70 py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-2">
              Facturación Electrónica Empresarial
            </p>
            <h2 id="facturacion-core-heading" className="text-3xl font-bold text-[#0F172A]">
              Control tributario y administrativo en cada etapa de su operación
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Pensado para gerencias generales, direcciones financieras y departamentos contables que requieren orden, respaldo legal y trazabilidad diaria.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.title}
                  className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-[0_6px_24px_rgb(15,23,42,0.04)] hover:border-[#10B981]/60 hover:shadow-[0_14px_34px_rgb(15,23,42,0.08)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#0F172A] text-[#10B981] flex items-center justify-center mb-5 shadow-sm">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0F172A]">{cap.title}</h3>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">{cap.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Core Invoicing Action Bar — Deep Navy Brand Anchor with Emerald Glow */}
          <div className="relative overflow-hidden mt-12 p-7 sm:p-9 rounded-2xl bg-[#0F172A] text-white shadow-[0_20px_50px_rgb(15,23,42,0.16)] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div
              className="absolute -right-12 -top-12 w-64 h-64 bg-[#10B981]/25 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-1.5">
                Conectividad empresarial
              </p>
              <h3 className="text-xl font-bold text-white">
                Integración directa con su ERP o sistema contable
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Si su organización ya opera con un ERP o software contable propio, coordinamos la conexión para mantener la facturación, los gastos y la contabilidad sincronizados sin trabajo duplicado.
              </p>
            </div>
            <div className="relative flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('facturacion')}
                className="px-5 py-3 rounded-full bg-[#10B981] hover:bg-emerald-400 text-[#0F172A] font-bold text-xs inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <span>Probar estación de facturación</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('precios')}
                className="px-5 py-3 rounded-full border border-slate-600 hover:border-slate-400 bg-white/5 text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                Configurar plan empresarial
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECONDARY SECTION: COMPLEMENTARY PRODUCTS (POS & SINPE) */}
      <section
        aria-labelledby="complementarios-heading"
        className="bg-white border-t border-slate-200/70 py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-2">
              Productos complementarios
            </p>
            <h2 id="complementarios-heading" className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Soluciones adicionales que puede integrar cuando su operación lo requiera
            </h2>
            <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
              Módulos nativos e independientes que se activan sobre su cuenta de Simpify Facturación únicamente si su empresa atiende mostradores físicos o recibe alto volumen de transferencias.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                id: 'pos',
                title: 'Simpify POS',
                subtitle: 'Punto de Venta y control de cajas',
                desc: 'Módulo opcional para locales comerciales y cadenas con múltiples cajas. Agiliza el cobro en mostrador, emite tiquetes térmicos, sigue operando si falla la conexión a internet y consolida el arqueo diario.',
                items: [
                  'Control de cajas por sucursal y turno',
                  'Impresión de tiquetes térmicos y facturación desde mostrador',
                  'Cierres consolidados por efectivo, tarjeta y transferencia',
                ],
                cta: 'Ver Punto de Venta',
                icon: ShoppingBag,
              },
              {
                id: 'sinpe',
                title: 'Simpify SINPE',
                subtitle: 'Control y conciliación de SINPE Móvil',
                desc: 'Módulo opcional para empresas que reciben transferencias por SINPE Móvil. Registra cada ingreso verificado por el banco, evita comprobantes alterados y permite a los cajeros confirmar cobros sin ver sus saldos.',
                items: [
                  'Validación automática contra confirmaciones bancarias',
                  'Consulta segura para cajeros sin acceso a cuentas bancarias',
                  'Historial por cliente listo para facturar o exportar',
                ],
                cta: 'Ver Control SINPE',
                icon: Smartphone,
              },
            ].map((mod) => {
              const Icon = mod.icon;
              return (
                <article
                  key={mod.id}
                  className="p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 flex flex-col justify-between hover:border-[#10B981]/60 hover:shadow-[0_14px_34px_rgb(15,23,42,0.07)] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-11 h-11 rounded-xl bg-[#0F172A] text-[#10B981] flex items-center justify-center shadow-sm">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                        Módulo complementario
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0F172A]">{mod.title}</h3>
                    <p className="text-xs font-semibold text-emerald-700 mt-1">{mod.subtitle}</p>
                    <p className="text-sm text-slate-600 mt-4 leading-relaxed">{mod.desc}</p>

                    <ul className="space-y-2.5 mt-6 pt-6 border-t border-slate-200/70 text-xs text-slate-600">
                      {mod.items.map((it) => (
                        <li key={it} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab(mod.id)}
                    className="mt-8 inline-flex items-center gap-2 text-xs font-bold text-[#0F172A] hover:text-emerald-600 transition-colors cursor-pointer"
                  >
                    <span>{mod.cta}</span>
                    <ArrowRight className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISIBLE COLLAPSIBLE FAQ SECTION (SYNCED WITH FAQPage JSON-LD) */}
      <FaqSection />
    </div>
  );
}
