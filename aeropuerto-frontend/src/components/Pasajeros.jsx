import { useState, useEffect } from 'react';

const API_PASAJEROS = '/api/pasajeros';
const API_VUELOS    = '/api/vuelos';
const VACIO = { nombre: '', apellido: '', pasaporte: '', nacionalidad: '', vuelo_id: '' };

export default function Pasajeros() {
  const [lista,     setLista]     = useState([]);
  const [vuelos,    setVuelos]    = useState([]);
  const [form,      setForm]      = useState(VACIO);
  const [editId,    setEditId]    = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [mensaje,   setMensaje]   = useState('');
  const [error,     setError]     = useState('');
  const [busqueda,  setBusqueda]  = useState('');
  const [cargando,  setCargando]  = useState(true);

  useEffect(() => { cargar(); cargarVuelos(); }, []);

  async function cargar() {
    setCargando(true);
    try {
      const res  = await fetch(API_PASAJEROS);
      const json = await res.json();
      setLista(json.datos ?? []);
    } catch {
      setError('No se pudo conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  }

  async function cargarVuelos() {
    try {
      const res  = await fetch(API_VUELOS);
      const json = await res.json();
      setVuelos(json.datos ?? []);
    } catch { /* ignorar */ }
  }

  function abrirCrear() {
    setForm(VACIO); setEditId(null); setMensaje(''); setError(''); setShowModal(true);
  }

  function abrirEditar(item) {
    setForm({ ...item, vuelo_id: item.vuelo_id ?? '' });
    setEditId(item.id); setMensaje(''); setError(''); setShowModal(true);
  }

  function cerrar() { setShowModal(false); }

  function onChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  async function guardar(e) {
    e.preventDefault();
    setError('');
    const body = { ...form, vuelo_id: form.vuelo_id === '' ? null : Number(form.vuelo_id) };
    try {
      const res = editId
        ? await fetch(`${API_PASAJEROS}/${editId}`, { method: 'PUT',  headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        : await fetch(API_PASAJEROS,                { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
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
    if (!confirm('¿Eliminar este pasajero?')) return;
    try {
      const res  = await fetch(`${API_PASAJEROS}/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (!res.ok) { alert(json.error); return; }
      await cargar();
    } catch { alert('Error de red.'); }
  }

  const filtrados = lista.filter(p =>
    [p.nombre, p.apellido, p.pasaporte, p.nacionalidad]
      .some(c => c.toLowerCase().includes(busqueda.toLowerCase()))
  );
  const conVuelo  = lista.filter(p => p.vuelo_id).length;
  const sinVuelo  = lista.length - conVuelo;

  return (
    <div>

      {/* ── Título de sección ─── */}
      <div className="w3-margin-bottom">
        <h2 className="w3-text-deep-purple" style={{ margin: 0, fontWeight: 700 }}>👤 Pasajeros</h2>
        <p className="w3-text-grey w3-small" style={{ margin: '4px 0 0' }}>
          Administra los pasajeros registrados en el sistema
        </p>
      </div>

      {/* ── Tarjetas de estadísticas ─── */}
      <div className="w3-row-padding w3-margin-bottom">
        <div className="w3-third w3-margin-bottom">
          <div className="w3-card-4 w3-round-large w3-white w3-padding" style={{ borderLeft: '5px solid #673ab7' }}>
            <div className="w3-row">
              <div className="w3-col" style={{ width: 56 }}>
                <div className="w3-circle w3-deep-purple w3-center" style={{ width: 50, height: 50, lineHeight: '50px', fontSize: '1.4rem', textAlign: 'center' }}>👤</div>
              </div>
              <div className="w3-rest w3-padding-small">
                <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{lista.length}</div>
                <div className="w3-text-grey w3-small">Total de pasajeros</div>
              </div>
            </div>
          </div>
        </div>
        <div className="w3-third w3-margin-bottom">
          <div className="w3-card-4 w3-round-large w3-white w3-padding" style={{ borderLeft: '5px solid #2196f3' }}>
            <div className="w3-row">
              <div className="w3-col" style={{ width: 56 }}>
                <div className="w3-circle w3-blue w3-center" style={{ width: 50, height: 50, lineHeight: '50px', fontSize: '1.4rem', textAlign: 'center' }}>✈</div>
              </div>
              <div className="w3-rest w3-padding-small">
                <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{conVuelo}</div>
                <div className="w3-text-grey w3-small">Con vuelo asignado</div>
              </div>
            </div>
          </div>
        </div>
        <div className="w3-third w3-margin-bottom">
          <div className="w3-card-4 w3-round-large w3-white w3-padding" style={{ borderLeft: '5px solid #9e9e9e' }}>
            <div className="w3-row">
              <div className="w3-col" style={{ width: 56 }}>
                <div className="w3-circle w3-grey w3-center" style={{ width: 50, height: 50, lineHeight: '50px', fontSize: '1.4rem', textAlign: 'center' }}>–</div>
              </div>
              <div className="w3-rest w3-padding-small">
                <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{sinVuelo}</div>
                <div className="w3-text-grey w3-small">Sin vuelo</div>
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
              placeholder="🔍  Buscar nombre, pasaporte, país..."
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
            />
          </div>
          <button onClick={abrirCrear}
            className="w3-bar-item w3-button w3-deep-purple w3-round w3-right"
            style={{ fontWeight: 600 }}>
            ＋ Nuevo Pasajero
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
                <tr className="w3-deep-purple" style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Apellido</th>
                  <th>Pasaporte</th>
                  <th>Nacionalidad</th>
                  <th>Vuelo asignado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.length === 0 && (
                  <tr>
                    <td colSpan="7" className="w3-center w3-padding-large w3-text-grey">
                      {busqueda ? '🔍 Sin resultados para la búsqueda.' : 'No hay pasajeros registrados.'}
                    </td>
                  </tr>
                )}
                {filtrados.map(p => (
                  <tr key={p.id}>
                    <td className="w3-text-grey w3-small">{p.id}</td>
                    <td><strong className="w3-text-deep-purple">{p.nombre}</strong></td>
                    <td>{p.apellido}</td>
                    <td>
                      <span className="w3-tag w3-round w3-light-grey w3-text-dark-grey w3-small"
                        style={{ fontFamily: 'monospace', fontWeight: 600 }}>
                        {p.pasaporte}
                      </span>
                    </td>
                    <td>{p.nacionalidad}</td>
                    <td>
                      {p.numero_vuelo
                        ? <span className="w3-tag w3-round w3-blue w3-small">
                            ✈ {p.numero_vuelo} → {p.vuelo_destino}
                          </span>
                        : <span className="w3-text-grey w3-small">— Sin vuelo</span>
                      }
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <button onClick={() => abrirEditar(p)}
                        className="w3-button w3-blue w3-small w3-round"
                        style={{ marginRight: 4 }}>✏ Editar</button>
                      <button onClick={() => eliminar(p.id)}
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
            style={{ maxWidth: 520, borderRadius: 12, overflow: 'hidden', margin: '6% auto' }}>

            <header className="w3-deep-purple w3-padding">
              <span onClick={cerrar}
                className="w3-button w3-display-topright w3-hover-red w3-large">&times;</span>
              <h3 style={{ margin: 0 }}>{editId ? '✏ Editar Pasajero' : '👤 Nuevo Pasajero'}</h3>
              <p className="w3-small w3-opacity" style={{ margin: '4px 0 0' }}>
                {editId ? 'Modifica los datos del pasajero' : 'Registra un nuevo pasajero en el sistema'}
              </p>
            </header>

            <form onSubmit={guardar} className="w3-container w3-padding-large">
              {error   && <div className="w3-panel w3-pale-red w3-border w3-border-red w3-round"><p>⚠ {error}</p></div>}
              {mensaje && <div className="w3-panel w3-pale-green w3-border w3-border-green w3-round"><p>✓ {mensaje}</p></div>}

              <div className="w3-row-padding">
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Nombre *</b></label>
                  <input name="nombre" value={form.nombre} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    placeholder="ej. Carlos" required />
                </div>
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Apellido *</b></label>
                  <input name="apellido" value={form.apellido} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    placeholder="ej. Ramirez" required />
                </div>
              </div>

              <div className="w3-row-padding">
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Pasaporte *</b></label>
                  <input name="pasaporte" value={form.pasaporte} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    placeholder="ej. MX001234" required />
                </div>
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Nacionalidad *</b></label>
                  <input name="nacionalidad" value={form.nacionalidad} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    placeholder="ej. Mexicana" required />
                </div>
              </div>

              <label className="w3-text-grey"><b>Vuelo asignado</b> <span className="w3-small">(opcional)</span></label>
              <select name="vuelo_id" value={form.vuelo_id} onChange={onChange}
                className="w3-select w3-border w3-round w3-margin-bottom">
                <option value="">— Sin vuelo —</option>
                {vuelos.filter(v => v.activo).map(v => (
                  <option key={v.id} value={v.id}>
                    {v.numero_vuelo} · {v.origen} → {v.destino} ({v.fecha_salida})
                  </option>
                ))}
              </select>

              <div className="w3-bar w3-padding-small" style={{ borderTop: '1px solid #eee', marginTop: 8 }}>
                <button type="submit"
                  className="w3-bar-item w3-button w3-deep-purple w3-round w3-right"
                  style={{ fontWeight: 600 }}>
                  {editId ? '💾 Guardar cambios' : '👤 Crear pasajero'}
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
