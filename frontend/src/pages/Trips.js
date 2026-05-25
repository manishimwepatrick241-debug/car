// pages/Trips.js
import { useEffect, useState } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import Spinner from '../components/Spinner';

const emptyForm = { vehicle_id: '', driver_id: '', destination: '', distance: '', departure_date: '', return_date: '', status: 'scheduled' };

const statusColors = {
  scheduled: 'bg-blue-100 text-blue-700',
  ongoing: 'bg-yellow-100 text-yellow-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const Trips = () => {
  const [trips, setTrips] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState('');

  const fetchAll = async () => {
    setLoading(true);
    const [t, v, d] = await Promise.all([api.get('/trips'), api.get('/vehicles'), api.get('/drivers')]);
    setTrips(t.data); setVehicles(v.data); setDrivers(d.data);
    setLoading(false);
  };

  useEffect(() => { fetchAll(); }, []);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setError(''); setShowModal(true); };
  const openEdit = (t) => {
    setForm({
      vehicle_id: t.vehicle_id, driver_id: t.driver_id, destination: t.destination,
      distance: t.distance || '', departure_date: t.departure_date?.split('T')[0] || '',
      return_date: t.return_date?.split('T')[0] || '', status: t.status,
    });
    setEditId(t.id); setError(''); setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try {
      if (editId) await api.put(`/trips/${editId}`, form);
      else await api.post('/trips', form);
      setShowModal(false); fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving trip.');
    }
  };

  const handleDelete = async () => {
    await api.delete(`/trips/${deleteId}`);
    setDeleteId(null); fetchAll();
  };

  const fc = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🗺️ Trips</h1>
        <button onClick={openAdd} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          + Add Trip
        </button>
      </div>

      {loading ? <Spinner /> : (
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                {['#', 'Vehicle', 'Driver', 'Destination', 'Distance', 'Departure', 'Return', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {trips.length === 0 ? (
                <tr><td colSpan={9} className="text-center py-8 text-gray-400">No trips found.</td></tr>
              ) : trips.map((t, i) => (
                <tr key={t.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{t.plate_number}</td>
                  <td className="px-4 py-3 text-gray-600">{t.driver_name}</td>
                  <td className="px-4 py-3 text-gray-600">{t.destination}</td>
                  <td className="px-4 py-3 text-gray-500">{t.distance ? `${t.distance} km` : '—'}</td>
                  <td className="px-4 py-3 text-gray-500">{new Date(t.departure_date).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-gray-500">{t.return_date ? new Date(t.return_date).toLocaleDateString() : '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[t.status]}`}>{t.status}</span>
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => openEdit(t)} className="text-blue-600 hover:underline text-xs font-medium">Edit</button>
                    <button onClick={() => setDeleteId(t.id)} className="text-red-500 hover:underline text-xs font-medium">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <Modal title={editId ? 'Edit Trip' : 'Add Trip'} onClose={() => setShowModal(false)}>
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle</label>
              <select name="vehicle_id" value={form.vehicle_id} onChange={fc} required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select vehicle</option>
                {vehicles.map((v) => <option key={v.id} value={v.id}>{v.plate_number} — {v.model}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Driver</label>
              <select name="driver_id" value={form.driver_id} onChange={fc} required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select driver</option>
                {drivers.map((d) => <option key={d.id} value={d.id}>{d.full_name}</option>)}
              </select>
            </div>
            {[
              { label: 'Destination', name: 'destination', type: 'text', required: true },
              { label: 'Distance (km)', name: 'distance', type: 'number', required: false },
              { label: 'Departure Date', name: 'departure_date', type: 'date', required: true },
              { label: 'Return Date', name: 'return_date', type: 'date', required: false },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                <input type={f.type} name={f.name} value={form[f.name]} onChange={fc} required={f.required}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select name="status" value={form.status} onChange={fc}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                {['scheduled', 'ongoing', 'completed', 'cancelled'].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowModal(false)} className="flex-1 border border-gray-300 rounded-lg py-2 hover:bg-gray-50">Cancel</button>
              <button type="submit" className="flex-1 bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700">{editId ? 'Update' : 'Add'}</button>
            </div>
          </form>
        </Modal>
      )}

      {deleteId && (
        <ConfirmDialog message="Delete this trip?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
      )}
    </div>
  );
};

export default Trips;
