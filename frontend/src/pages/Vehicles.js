// pages/Vehicles.js
import { useEffect, useState } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import Spinner from '../components/Spinner';

const emptyForm = { plate_number: '', model: '', status: 'active', purchase_date: '' };

const statusColors = {
  active: 'bg-green-100 text-green-700',
  inactive: 'bg-gray-100 text-gray-600',
  maintenance: 'bg-yellow-100 text-yellow-700',
};

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState('');

  const fetchVehicles = async () => {
    setLoading(true);
    const { data } = await api.get(`/vehicles?search=${search}`);
    setVehicles(data);
    setLoading(false);
  };

  useEffect(() => { fetchVehicles(); }, [search]);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setError(''); setShowModal(true); };
  const openEdit = (v) => { setForm({ plate_number: v.plate_number, model: v.model, status: v.status, purchase_date: v.purchase_date?.split('T')[0] || '' }); setEditId(v.id); setError(''); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try {
      if (editId) await api.put(`/vehicles/${editId}`, form);
      else await api.post('/vehicles', form);
      setShowModal(false);
      fetchVehicles();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving vehicle.');
    }
  };

  const handleDelete = async () => {
    await api.delete(`/vehicles/${deleteId}`);
    setDeleteId(null);
    fetchVehicles();
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🚗 Vehicles</h1>
        <div className="flex gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search vehicles..."
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button onClick={openAdd} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            + Add Vehicle
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? <Spinner /> : (
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                {['#', 'Plate Number', 'Model', 'Status', 'Purchase Date', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {vehicles.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">No vehicles found.</td></tr>
              ) : vehicles.map((v, i) => (
                <tr key={v.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 text-gray-500">{i + 1}</td>
                  <td className="px-5 py-3 font-medium text-gray-800">{v.plate_number}</td>
                  <td className="px-5 py-3 text-gray-600">{v.model}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[v.status]}`}>{v.status}</span>
                  </td>
                  <td className="px-5 py-3 text-gray-500">{v.purchase_date ? new Date(v.purchase_date).toLocaleDateString() : '—'}</td>
                  <td className="px-5 py-3 flex gap-2">
                    <button onClick={() => openEdit(v)} className="text-blue-600 hover:underline text-xs font-medium">Edit</button>
                    <button onClick={() => setDeleteId(v.id)} className="text-red-500 hover:underline text-xs font-medium">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <Modal title={editId ? 'Edit Vehicle' : 'Add Vehicle'} onClose={() => setShowModal(false)}>
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: 'Plate Number', name: 'plate_number', type: 'text' },
              { label: 'Model', name: 'model', type: 'text' },
              { label: 'Purchase Date', name: 'purchase_date', type: 'date' },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                <input type={f.type} name={f.name} value={form[f.name]}
                  onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
                  required={f.name !== 'purchase_date'}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select name="status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowModal(false)} className="flex-1 border border-gray-300 rounded-lg py-2 hover:bg-gray-50">Cancel</button>
              <button type="submit" className="flex-1 bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700">{editId ? 'Update' : 'Add'}</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <ConfirmDialog message="Are you sure you want to delete this vehicle?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
      )}
    </div>
  );
};

export default Vehicles;
