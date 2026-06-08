import { useState } from 'react';
import Vuelos     from './components/Vuelos.jsx';
import Aerolineas from './components/Aerolineas.jsx';
import Pasajeros  from './components/Pasajeros.jsx';

const tabs = [
  { key: 'vuelos',     label: '✈  Vuelos'     },
  { key: 'aerolineas', label: '🏢  Aerolíneas' },
  { key: 'pasajeros',  label: '👤  Pasajeros'  },
];

export default function App() {
  const [tab, setTab] = useState('vuelos');

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f9' }}>

      {/* ── Encabezado fijo ───────────────────────────────── */}
      <div className="w3-top w3-indigo w3-card-4" style={{ zIndex: 99 }}>
        <div className="w3-bar" style={{ alignItems: 'center' }}>

          {/* Logo + título */}
          <div className="w3-bar-item w3-padding">
            <span style={{ fontSize: '1.45rem', fontWeight: 700, letterSpacing: 1 }}>
              ✈ AeroSistema
            </span>
            <span className="w3-small w3-opacity" style={{ display: 'block', marginTop: -2 }}>
              Gestión Aeroportuaria
            </span>
          </div>

          {/* Navegación */}
          <div className="w3-right">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`w3-bar-item w3-button w3-padding-large w3-hover-blue ${
                  tab === t.key ? 'w3-blue w3-text-white' : ''
                }`}
                style={{ fontWeight: tab === t.key ? 700 : 400, borderBottom: tab === t.key ? '3px solid white' : '3px solid transparent' }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Contenido ─────────────────────────────────────── */}
      <div style={{ paddingTop: 58, paddingBottom: 40 }}>
        <div className="w3-container" style={{ maxWidth: 1280, margin: '0 auto', padding: '2rem 1.5rem' }}>
          {tab === 'vuelos'     && <Vuelos />}
          {tab === 'aerolineas' && <Aerolineas />}
          {tab === 'pasajeros'  && <Pasajeros />}
        </div>
      </div>

      {/* ── Pie de página ─────────────────────────────────── */}
      <footer className="w3-indigo w3-center w3-padding" style={{ position: 'fixed', bottom: 0, width: '100%', zIndex: 99 }}>
        <span className="w3-small w3-opacity">
          Sistema de Aeropuerto · Aplicaciones con Base de Datos · 2026
        </span>
      </footer>
    </div>
  );
}
