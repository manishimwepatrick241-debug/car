// components/StatCard.js
// Reusable card that shows a number and label on the dashboard

const StatCard = ({ title, value, icon, color }) => (
  <div className={`bg-white rounded-xl shadow p-6 flex items-center gap-4 border-l-4 ${color}`}>
    <div className="text-4xl">{icon}</div>
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);
export default StatCard;
