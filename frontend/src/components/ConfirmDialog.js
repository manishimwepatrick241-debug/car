// components/ConfirmDialog.js
// Shows a "Are you sure?" popup before deleting

const ConfirmDialog = ({ message, onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm text-center">
      <p className="text-gray-700 text-lg mb-6">{message}</p>
      <div className="flex gap-3 justify-center">
        <button onClick={onCancel} className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100">Cancel</button>
        <button onClick={onConfirm} className="px-5 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600">Delete</button>
      </div>
    </div>
  </div>
);
export default ConfirmDialog;
