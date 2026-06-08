import { useState, useEffect } from 'react';

const API = '/api/vuelos';
const VACIO = {
  numero_vuelo: '', aerolinea: '', origen: '', destino: '',
  fecha_salida: '', hora_salida: '', hora_llegada: '', capacidad: '', activo: 1,
};

export default function Vuelos() {
  const [vuelos,    setVuelos]    = useState([]);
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
      setVuelos(json.datos ?? []);
    } catch {
      setError('No se pudo conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  }

  function abrirCrear() {
    setForm(VACIO); setEditId(null); setMensaje(''); setError(''); setShowModal(true);
  }

  function abrirEditar(v) {
    setForm({ ...v }); setEditId(v.id); setMensaje(''); setError(''); setShowModal(true);
  }

  function cerrar() { setShowModal(false); }

  function onChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  async function guardar(e) {
    e.preventDefault();
    setError('');
    const body = { ...form, capacidad: Number(form.capacidad), activo: Number(form.activo) };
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
    if (!confirm('¿Eliminar este vuelo?')) return;
    try {
      const res  = await fetch(`${API}/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (!res.ok) { alert(json.error); return; }
      await cargar();
    } catch { alert('Error de red.'); }
  }

  const filtrados = vuelos.filter(v =>
    [v.numero_vuelo, v.aerolinea, v.origen, v.destino]
      .some(c => c.toLowerCase().includes(busqueda.toLowerCase()))
  );
  const activos    = vuelos.filter(v => v.activo).length;
  const cancelados = vuelos.length - activos;

  return (
    <div>

      {/* ── Título de sección ─── */}
      <div className="w3-margin-bottom">
        <h2 className="w3-text-indigo" style={{ margin: 0, fontWeight: 700 }}>✈ Vuelos</h2>
        <p className="w3-text-grey w3-small" style={{ margin: '4px 0 0' }}>
          Administra los vuelos registrados en el sistema
        </p>
      </div>

      {/* ── Tarjetas de estadísticas ─── */}
      <div className="w3-row-padding w3-margin-bottom">
        <div className="w3-third w3-margin-bottom">
          <div className="w3-card-4 w3-round-large w3-white w3-padding" style={{ borderLeft: '5px solid #3f51b5' }}>
            <div className="w3-row">
              <div className="w3-col" style={{ width: 56 }}>
                <div className="w3-circle w3-indigo w3-center w3-padding" style={{ width: 50, height: 50, lineHeight: '50px', fontSize: '1.4rem' }}>✈</div>
              </div>
              <div className="w3-rest w3-padding-small">
                <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{vuelos.length}</div>
                <div className="w3-text-grey w3-small">Total de vuelos</div>
              </div>
            </div>
          </div>
        </div>
        <div className="w3-third w3-margin-bottom">
          <div className="w3-card-4 w3-round-large w3-white w3-padding" style={{ borderLeft: '5px solid #4caf50' }}>
            <div className="w3-row">
              <div className="w3-col" style={{ width: 56 }}>
                <div className="w3-circle w3-green w3-center w3-padding" style={{ width: 50, height: 50, lineHeight: '50px', fontSize: '1.4rem' }}>✓</div>
              </div>
              <div className="w3-rest w3-padding-small">
                <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{activos}</div>
                <div className="w3-text-grey w3-small">Activos</div>
              </div>
            </div>
          </div>
        </div>
        <div className="w3-third w3-margin-bottom">
          <div className="w3-card-4 w3-round-large w3-white w3-padding" style={{ borderLeft: '5px solid #f44336' }}>
            <div className="w3-row">
              <div className="w3-col" style={{ width: 56 }}>
                <div className="w3-circle w3-red w3-center w3-padding" style={{ width: 50, height: 50, lineHeight: '50px', fontSize: '1.4rem' }}>✕</div>
              </div>
              <div className="w3-rest w3-padding-small">
                <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{cancelados}</div>
                <div className="w3-text-grey w3-small">Cancelados</div>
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
              placeholder="🔍  Buscar vuelo, aerolínea, origen..."
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
            />
          </div>
          <button onClick={abrirCrear}
            className="w3-bar-item w3-button w3-indigo w3-round w3-right"
            style={{ fontWeight: 600 }}>
            ＋ Nuevo Vuelo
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
                <tr className="w3-indigo" style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  <th>ID</th>
                  <th>Número</th>
                  <th>Aerolínea</th>
                  <th>Origen</th>
                  <th>Destino</th>
                  <th>Fecha</th>
                  <th>Salida</th>
                  <th>Llegada</th>
                  <th>Cap.</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.length === 0 && (
                  <tr>
                    <td colSpan="11" className="w3-center w3-padding-large w3-text-grey">
                      {busqueda ? '🔍 Sin resultados para la búsqueda.' : 'No hay vuelos registrados.'}
                    </td>
                  </tr>
                )}
                {filtrados.map(v => (
                  <tr key={v.id}>
                    <td className="w3-text-grey w3-small">{v.id}</td>
                    <td><strong className="w3-text-indigo">{v.numero_vuelo}</strong></td>
                    <td>{v.aerolinea}</td>
                    <td>{v.origen}</td>
                    <td>{v.destino}</td>
                    <td>{v.fecha_salida}</td>
                    <td>{v.hora_salida}</td>
                    <td>{v.hora_llegada}</td>
                    <td className="w3-center">{v.capacidad}</td>
                    <td>
                      <span className={`w3-tag w3-round w3-small ${v.activo ? 'w3-green' : 'w3-red'}`}>
                        {v.activo ? '● Activo' : '● Cancelado'}
                      </span>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <button onClick={() => abrirEditar(v)}
                        className="w3-button w3-blue w3-small w3-round"
                        style={{ marginRight: 4 }}>✏ Editar</button>
                      <button onClick={() => eliminar(v.id)}
                        className="w3-button w3-red w3-small w3-round">🗑 Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="w3-padding w3-light-grey w3-small w3-text-grey" style={{ borderTop: '1px solid #eee' }}>
          Mostrando {filtrados.length} de {vuelos.length} registros
        </div>
      </div>

      {/* ── Modal ─── */}
      {showModal && (
        <div className="w3-modal" style={{ display: 'block', zIndex: 200 }}>
          <div className="w3-modal-content w3-card-4 w3-animate-top"
            style={{ maxWidth: 600, borderRadius: 12, overflow: 'hidden', margin: '5% auto' }}>

            <header className="w3-indigo w3-padding">
              <span onClick={cerrar}
                className="w3-button w3-display-topright w3-hover-red w3-large">&times;</span>
              <h3 style={{ margin: 0 }}>{editId ? '✏ Editar Vuelo' : '✈ Nuevo Vuelo'}</h3>
              <p className="w3-small w3-opacity" style={{ margin: '4px 0 0' }}>
                {editId ? 'Modifica los datos del vuelo' : 'Completa el formulario para registrar un vuelo'}
              </p>
            </header>

            <form onSubmit={guardar} className="w3-container w3-padding-large">
              {error   && <div className="w3-panel w3-pale-red w3-border w3-border-red w3-round"><p>⚠ {error}</p></div>}
              {mensaje && <div className="w3-panel w3-pale-green w3-border w3-border-green w3-round"><p>✓ {mensaje}</p></div>}

              <div className="w3-row-padding">
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Número de vuelo *</b></label>
                  <input name="numero_vuelo" value={form.numero_vuelo} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    placeholder="ej. AM101" required />
                </div>
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Aerolínea *</b></label>
                  <input name="aerolinea" value={form.aerolinea} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    placeholder="ej. Aeromexico" required />
                </div>
              </div>

              <div className="w3-row-padding">
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Origen *</b></label>
                  <input name="origen" value={form.origen} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    placeholder="ej. Ciudad de Mexico" required />
                </div>
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Destino *</b></label>
                  <input name="destino" value={form.destino} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    placeholder="ej. Cancun" required />
                </div>
              </div>

              <div className="w3-row-padding">
                <div className="w3-third">
                  <label className="w3-text-grey"><b>Fecha de salida *</b></label>
                  <input type="date" name="fecha_salida" value={form.fecha_salida} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom" required />
                </div>
                <div className="w3-third">
                  <label className="w3-text-grey"><b>Hora salida *</b></label>
                  <input type="time" name="hora_salida" value={form.hora_salida} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom" required />
                </div>
                <div className="w3-third">
                  <label className="w3-text-grey"><b>Hora llegada *</b></label>
                  <input type="time" name="hora_llegada" value={form.hora_llegada} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom" required />
                </div>
              </div>

              <div className="w3-row-padding">
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Capacidad *</b></label>
                  <input type="number" name="capacidad" value={form.capacidad} onChange={onChange}
                    className="w3-input w3-border w3-round w3-margin-bottom"
                    min="1" placeholder="ej. 180" required />
                </div>
                <div className="w3-half">
                  <label className="w3-text-grey"><b>Estado</b></label>
                  <select name="activo" value={form.activo} onChange={onChange}
                    className="w3-select w3-border w3-round w3-margin-bottom">
                    <option value={1}>● Activo</option>
                    <option value={0}>● Cancelado</option>
                  </select>
                </div>
              </div>

              <div className="w3-bar w3-padding-small" style={{ borderTop: '1px solid #eee', marginTop: 8 }}>
                <button type="submit"
                  className="w3-bar-item w3-button w3-indigo w3-round w3-right"
                  style={{ fontWeight: 600 }}>
                  {editId ? '💾 Guardar cambios' : '✈ Crear vuelo'}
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
