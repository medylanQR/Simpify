import React, { useState } from 'react';
import Navbar, { SimpifyLogo } from './components/Navbar';
import EcosystemHome from './pages/EcosystemHome';
import SimpifySinpe from './pages/SimpifySinpe';
import SimpifyFacturacion from './pages/SimpifyFacturacion';
import SimpifyPOS from './pages/SimpifyPOS';
import PricingROI from './pages/PricingROI';
import { APP_LOGIN_URL, APP_REGISTER_URL } from './config/appLinks';

const INITIAL_TRANSACTIONS = [
  {
    id: 'SMP-849201',
    name: 'Carlos Alberto Rojas',
    phone: '+506 8842-1930',
    initials: 'CR',
    amount: 18500,
    date: 'Hoy, 10:42 AM',
    status: 'Recibido',
  },
  {
    id: 'SMP-849198',
    name: 'María José Vargas',
    phone: '+506 8712-3456',
    initials: 'MV',
    amount: 24000,
    date: 'Hoy, 10:15 AM',
    status: 'Recibido',
  },
  {
    id: 'SMP-849145',
    name: 'Sofía Quesada Mora',
    phone: '+506 7011-2233',
    initials: 'SQ',
    amount: 12750,
    date: 'Hoy, 09:30 AM',
    status: 'Completado',
  },
  {
    id: 'SMP-849112',
    name: 'Daniel Esteban Solano',
    phone: '+506 6190-4455',
    initials: 'DS',
    amount: 32500,
    date: 'Ayer, 06:12 PM',
    status: 'Completado',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [selectedTxForInvoice, setSelectedTxForInvoice] = useState(null);

  const handleAddTransaction = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleGoToInvoice = (tx) => {
    setSelectedTxForInvoice(tx);
    setActiveTab('facturacion');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1">
        {activeTab === 'home' && (
          <EcosystemHome setActiveTab={setActiveTab} transactions={transactions} />
        )}
        {activeTab === 'sinpe' && (
          <SimpifySinpe
            transactions={transactions}
            onAddTransaction={handleAddTransaction}
            onGoToInvoice={handleGoToInvoice}
          />
        )}
        {activeTab === 'facturacion' && (
          <SimpifyFacturacion
            transactions={transactions}
            selectedTx={selectedTxForInvoice}
          />
        )}
        {activeTab === 'pos' && (
          <SimpifyPOS onAddTransaction={handleAddTransaction} />
        )}
        {activeTab === 'precios' && <PricingROI setActiveTab={setActiveTab} />}
      </main>

      {/* Corporate Footer */}
      <footer className="bg-[#0F172A] text-slate-400 py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <SimpifyLogo size={28} />
            <span className="text-white font-extrabold text-lg">Simpify</span>
            <span className="text-xs text-slate-400">
              — SINPE Móvil, Facturación Electrónica v4.4 y POS en Costa Rica
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs">
            <a
              href={APP_LOGIN_URL}
              className="text-slate-300 hover:text-white transition-colors"
            >
              Iniciar sesión
            </a>
            <a
              href={APP_REGISTER_URL}
              className="text-[#10B981] hover:text-emerald-300 font-semibold transition-colors"
            >
              Prueba gratis 14 días
            </a>
            <p className="text-slate-500">
              © 2026 Simpify Costa Rica. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
