
export default function StatsCard({ title, value, icon: Icon, bgColor }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
        </div>
        <div className={`p-3 ${bgColor} rounded-full`}>
          <Icon className="w-8 h-8" />
        </div>
      </div>
    </div>
  );
}