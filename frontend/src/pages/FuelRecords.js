// pages/FuelRecords.js
import { useEffect, useState } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import Spinner from '../components/Spinner';

const emptyForm = { vehicle_id: '', amount: '', cost: '', date: '' };

const FuelRecords = () => {
  const [records, setRecords] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState('');

  const fetchAll = async () => {
    setLoading(true);
    const [f, v] = await Promise.all([api.get('/fuel'), api.get('/vehicles')]);
    setRecords(f.data); setVehicles(v.data);
    setLoading(false);
  };

  useEffect(() => { fetchAll(); }, []);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setError(''); setShowModal(true); };
  const openEdit = (r) => {
    setForm({ vehicle_id: r.vehicle_id, amount: r.amount, cost: r.cost, date: r.date?.split('T')[0] || '' });
    setEditId(r.id); setError(''); setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try {
      if (editId) await api.put(`/fuel/${editId}`, form);
      else await api.post('/fuel', form);
      setShowModal(false); fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving record.');
    }
  };

  const handleDelete = async () => {
    await api.delete(`/fuel/${deleteId}`);
    setDeleteId(null); fetchAll();
  };

  const fc = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">⛽ Fuel Records</h1>
        <button onClick={openAdd} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          + Add Fuel Record
        </button>
      </div>

      {loading ? <Spinner /> : (
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                {['#', 'Vehicle', 'Amount (L)', 'Cost', 'Date', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {records.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">No fuel records found.</td></tr>
              ) : records.map((r, i) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 text-gray-500">{i + 1}</td>
                  <td className="px-5 py-3 font-medium text-gray-800">{r.plate_number} — {r.model}</td>
                  <td className="px-5 py-3 text-gray-600">{r.amount} L</td>
                  <td className="px-5 py-3 text-gray-600">${Number(r.cost).toFixed(2)}</td>
                  <td className="px-5 py-3 text-gray-500">{new Date(r.date).toLocaleDateString()}</td>
                  <td className="px-5 py-3 flex gap-2">
                    <button onClick={() => openEdit(r)} className="text-blue-600 hover:underline text-xs font-medium">Edit</button>
                    <button onClick={() => setDeleteId(r.id)} className="text-red-500 hover:underline text-xs font-medium">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <Modal title={editId ? 'Edit Fuel Record' : 'Add Fuel Record'} onClose={() => setShowModal(false)}>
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
            {[
              { label: 'Amount (Liters)', name: 'amount', type: 'number' },
              { label: 'Cost', name: 'cost', type: 'number' },
              { label: 'Date', name: 'date', type: 'date' },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                <input type={f.type} name={f.name} value={form[f.name]} onChange={fc} required step="0.01"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowModal(false)} className="flex-1 border border-gray-300 rounded-lg py-2 hover:bg-gray-50">Cancel</button>
              <button type="submit" className="flex-1 bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700">{editId ? 'Update' : 'Add'}</button>
            </div>
          </form>
        </Modal>
      )}

      {deleteId && (
        <ConfirmDialog message="Delete this fuel record?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
      )}
    </div>
  );
};

export default FuelRecords;
