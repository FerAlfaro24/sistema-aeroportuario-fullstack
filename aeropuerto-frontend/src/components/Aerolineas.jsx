import { useState, useEffect } from 'react';

const API  = '/api/aerolineas';
const VACIO = { nombre: '', codigo_iata: '', pais: '', activo: 1 };

export default function Aerolineas() {
  const [lista,     setLista]     = useState([]);
  const [form,      setForm]      = useState(VACIO);
  const [editId,    setEditId]    = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [mensaje,   setMensaje]   = useState('');
  const [error,     setError]     = useState('');
  const [busqueda,  setBusqueda]  = useState('');
  const [cargando,  setCargando]  = useState(true);

  useEffect(() => { cargar(); }, []);

  async function cargar() {
    setCargando(true);
    try {
      const res  = await fetch(API);
      const json = await res.json();
      setLista(json.datos ?? []);
    } catch {
      setError('No se pudo conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  }

  function abrirCrear() {
    setForm(VACIO); setEditId(null); setMensaje(''); setError(''); setShowModal(true);
  }

  function abrirEditar(item) {
    setForm({ ...item }); setEditId(item.id); setMensaje(''); setError(''); setShowModal(true);
  }

  function cerrar() { setShowModal(false); }

  function onChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  async function guardar(e) {
    e.preventDefault();
    setError('');
    const body = { ...form, activo: Number(form.activo) };
    try {
      const res = editId
        ? await fetch(`${API}/${editId}`, { method: 'PUT',  headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        : await fetch(API,                { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const json = await res.json();
      if (!res.ok) { setError(json.error ?? 'Error'); return; }
      setMensaje(json.mensaje);
      await cargar();
      setTimeout(() => { setShowModal(false); setMensaje(''); }, 900);
    } catch {
      setError('Error de red.');
    }
  }

  async function eliminar(id) {
    if (!confirm('¿Eliminar esta aerolínea?')) return;
    try {
      const res  = await fetch(`${API}/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (!res.ok) { alert(json.error); return; }
      await cargar();
    } catch { alert('Error de red.'); }
  }

  const filtrados = lista.filter(a =>
    [a.nombre, a.codigo_iata, a.pais]
      .some(c => c.toLowerCase().includes(busqueda.toLowerCase()))
  );
  const activas   = lista.filter(a => a.activo).length;
  const inactivas = lista.length - activas;

  return (
    <div>

      {/* ── Título de sección ─── */}
      <div className="w3-margin-bottom">
        <h2 className="w3-text-teal" style={{ margin: 0, fontWeight: 700 }}>🏢 Aerolíneas</h2>
        <p className="w3-text-grey w3-small" style={{ margin: '4px 0 0' }}>
          Administra las aerolíneas registradas en el sistema
        </p>
      </div>

      {/* ── Tarjetas de estadísticas ─── */}
      <div className="w3-row-padding w3-margin-bottom">
        <div className="w3-third w3-margin-bottom">
          <div className="w3-card-4 w3-round-large w3-white w3-padding" style={{ borderLeft: '5px solid #009688' }}>
            <div className="w3-row">
              <div className="w3-col" style={{ width: 56 }}>
                <div className="w3-circle w3-teal w3-center" style={{ width: 50, height: 50, lineHeight: '50px', fontSize: '1.4rem', textAlign: 'center' }}>🏢</div>
              </div>
              <div className="w3-rest w3-padding-small">
                <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{lista.length}</div>
                <div className="w3-text-grey w3-small">Total de aerolíneas</div>
              </div>
            </div>
          </div>
        </div>
        <div className="w3-third w3-margin-bottom">
          <div className="w3-card-4 w3-round-large w3-white w3-padding" style={{ borderLeft: '5px solid #4caf50' }}>
            <div className="w3-row">
              <div className="w3-col" style={{ width: 56 }}>
                <div className="w3-circle w3-green w3-center" style={{ width: 50, height: 50, lineHeight: '50px', fontSize: '1.4rem', textAlign: 'center' }}>✓</div>
              </div>
              <div className="w3-rest w3-padding-small">
                <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{activas}</div>
                <div className="w3-text-grey w3-small">Activas</div>
              </div>
            </div>
          </div>
        </div>
        <div className="w3-third w3-margin-bottom">
          <div className="w3-card-4 w3-round-large w3-white w3-padding" style={{ borderLeft: '5px solid #ff9800' }}>
            <div className="w3-row">
              <div className="w3-col" style={{ width: 56 }}>
                <div className="w3-circle w3-orange w3-center" style={{ width: 50, height: 50, lineHeight: '50px', fontSize: '1.4rem', textAlign: 'center' }}>✕</div>
              </div>
              <div className="w3-rest w3-padding-small">
                <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{inactivas}</div>
                <div className="w3-text-grey w3-small">Inactivas</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Barra de herramientas ─── */}
      <div className="w3-card-4 w3-white w3-round-large w3-padding w3-margin-bottom">
        <div className="w3-bar">
          <div className="w3-bar-item">
            <input
              className="w3-input w3-border w3-round"
              style={{ width: 260 }}
              placeholder="🔍  Buscar aerolínea, código, país..."
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
            />
          </div>
          <button onClick={abrirCrear}
            className="w3-bar-item w3-button w3-teal w3-round w3-right"
            style={{ fontWeight: 600 }}>
            ＋ Nueva Aerolínea
          </button>
        </div>
      </div>

      {/* ── Tabla ─── */}
      <div className="w3-card-4 w3-round-large w3-white" style={{ overflow: 'hidden' }}>
        {cargando ? (
          <div className="w3-center w3-padding-32 w3-text-grey">Cargando...</div>
        ) : (
          <div className="w3-responsive">
            <table className="w3-table w3-striped w3-hoverable">
              <thead>
                <tr className="w3-teal" style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Código IATA</th>
                  <th>País</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.length === 0 && (
                  <tr>
                    <td colSpan="6" className="w3-center w3-padding-large w3-text-grey">
                      {busqueda ? '🔍 Sin resultados para la búsqueda.' : 'No hay aerolíneas registradas.'}
                    </td>
                  </tr>
                )}
                {filtrados.map(a => (
                  <tr key={a.id}>
                    <td className="w3-text-grey w3-small">{a.id}</td>
                    <td><strong className="w3-text-teal">{a.nombre}</strong></td>
                    <td>
                      <span className="w3-tag w3-round w3-teal w3-small" style={{ fontWeight: 700, letterSpacing: 1 }}>
                        {a.codigo_iata}
                      </span>
                    </td>
                    <td>{a.pais}</td>
                    <td>
                      <span className={`w3-tag w3-round w3-small ${a.activo ? 'w3-green' : 'w3-orange'}`}>
                        {a.activo ? '● Activa' : '● Inactiva'}
                      </span>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <button onClick={() => abrirEditar(a)}
                        className="w3-button w3-blue w3-small w3-round"
                        style={{ marginRight: 4 }}>✏ Editar</button>
                      <button onClick={() => eliminar(a.id)}
                        className="w3-button w3-red w3-small w3-round">🗑 Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="w3-padding w3-light-grey w3-small w3-text-grey" style={{ borderTop: '1px solid #eee' }}>
          Mostrando {filtrados.length} de {lista.length} registros
        </div>
      </div>

      {/* ── Modal ─── */}
      {showModal && (
        <div className="w3-modal" style={{ display: 'block', zIndex: 200 }}>
          <div className="w3-modal-content w3-card-4 w3-animate-top"
            style={{ maxWidth: 500, borderRadius: 12, overflow: 'hidden', margin: '8% auto' }}>

            <header className="w3-teal w3-padding">
              <span onClick={cerrar}
                className="w3-button w3-display-topright w3-hover-red w3-large">&times;</span>
              <h3 style={{ margin: 0 }}>{editId ? '✏ Editar Aerolínea' : '🏢 Nueva Aerolínea'}</h3>
              <p className="w3-small w3-opacity" style={{ margin: '4px 0 0' }}>
                {editId ? 'Modifica los datos de la aerolínea' : 'Registra una nueva aerolínea en el sistema'}
              </p>
            </header>

            <form onSubmit={guardar} className="w3-container w3-padding-large">
              {error   && <div className="w3-panel w3-pale-red w3-border w3-border-red w3-round"><p>⚠ {error}</p></div>}
              {mensaje && <div className="w3-panel w3-pale-green w3-border w3-border-green w3-round"><p>✓ {mensaje}</p></div>}

              <label className="w3-text-grey"><b>Nombre *</b></label>
              <input name="nombre" value={form.nombre} onChange={onChange}
                className="w3-input w3-border w3-round w3-margin-bottom"
                placeholder="ej. Aeromexico" required />

              <div className="w3-row-padding">
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Código IATA *</b></label>
                  <input name="codigo_iata" value={form.codigo_iata} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    maxLength={3} placeholder="ej. AM" required />
                </div>
                <div className="w3-half">
                  <label className="w3-text-grey"><b>País *</b></label>
                  <input name="pais" value={form.pais} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    placeholder="ej. Mexico" required />
                </div>
              </div>

              <label className="w3-text-grey"><b>Estado</b></label>
              <select name="activo" value={form.activo} onChange={onChange}
                className="w3-select w3-border w3-round w3-margin-bottom">
                <option value={1}>● Activa</option>
                <option value={0}>● Inactiva</option>
              </select>

              <div className="w3-bar w3-padding-small" style={{ borderTop: '1px solid #eee', marginTop: 8 }}>
                <button type="submit"
                  className="w3-bar-item w3-button w3-teal w3-round w3-right"
                  style={{ fontWeight: 600 }}>
                  {editId ? '💾 Guardar cambios' : '🏢 Crear aerolínea'}
                </button>
                <button type="button" onClick={cerrar}
                  className="w3-bar-item w3-button w3-light-grey w3-round w3-right"
                  style={{ marginRight: 8 }}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
