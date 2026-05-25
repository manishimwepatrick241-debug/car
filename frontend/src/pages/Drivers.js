// pages/Drivers.js
import { useEffect, useState } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import Spinner from '../components/Spinner';

const emptyForm = { full_name: '', telephone: '', license_number: '', address: '' };

const Drivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState('');

  const fetchDrivers = async () => {
    setLoading(true);
    const { data } = await api.get(`/drivers?search=${search}`);
    setDrivers(data);
    setLoading(false);
  };

  useEffect(() => { fetchDrivers(); }, [search]);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setError(''); setShowModal(true); };
  const openEdit = (d) => { setForm({ full_name: d.full_name, telephone: d.telephone, license_number: d.license_number, address: d.address || '' }); setEditId(d.id); setError(''); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try {
      if (editId) await api.put(`/drivers/${editId}`, form);
      else await api.post('/drivers', form);
      setShowModal(false);
      fetchDrivers();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving driver.');
    }
  };

  const handleDelete = async () => {
    await api.delete(`/drivers/${deleteId}`);
    setDeleteId(null);
    fetchDrivers();
  };

  const fields = [
    { label: 'Full Name', name: 'full_name', type: 'text' },
    { label: 'Telephone', name: 'telephone', type: 'text' },
    { label: 'License Number', name: 'license_number', type: 'text' },
    { label: 'Address', name: 'address', type: 'text' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">👤 Drivers</h1>
        <div className="flex gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search drivers..."
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button onClick={openAdd} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            + Add Driver
          </button>
        </div>
      </div>

      {loading ? <Spinner /> : (
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                {['#', 'Full Name', 'Telephone', 'License Number', 'Address', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {drivers.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">No drivers found.</td></tr>
              ) : drivers.map((d, i) => (
                <tr key={d.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 text-gray-500">{i + 1}</td>
                  <td className="px-5 py-3 font-medium text-gray-800">{d.full_name}</td>
                  <td className="px-5 py-3 text-gray-600">{d.telephone}</td>
                  <td className="px-5 py-3 text-gray-600">{d.license_number}</td>
                  <td className="px-5 py-3 text-gray-500">{d.address || '—'}</td>
                  <td className="px-5 py-3 flex gap-2">
                    <button onClick={() => openEdit(d)} className="text-blue-600 hover:underline text-xs font-medium">Edit</button>
                    <button onClick={() => setDeleteId(d.id)} className="text-red-500 hover:underline text-xs font-medium">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <Modal title={editId ? 'Edit Driver' : 'Add Driver'} onClose={() => setShowModal(false)}>
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((f) => (
              <div key={f.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                <input type={f.type} name={f.name} value={form[f.name]}
                  onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
                  required={f.name !== 'address'}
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
        <ConfirmDialog message="Are you sure you want to delete this driver?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
      )}
    </div>
  );
};

export default Drivers;
