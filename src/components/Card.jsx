export default function Card({ title, amount, icon: Icon, color }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 flex items-center justify-between">
      <div>
        <p className="text-slate-400 text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold text-white mt-1">{amount}</h3>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  )
}