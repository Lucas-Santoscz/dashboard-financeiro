import { ArrowUpRight, ArrowDownLeft } from 'lucide-react'

export default function TransactionsTable({ transactions = [] }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mt-8">
      <h2 className="text-xl font-bold text-white mb-4">Transações Recentes</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400 text-sm">
              <th className="pb-3">Descrição</th>
              <th className="pb-3">Categoria</th>
              <th className="pb-3">Data</th>
              <th className="pb-3 text-right">Valor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {transactions.map((item) => (
              <tr key={item.id} className="text-slate-300 hover:bg-slate-700/30 transition-colors">
                <td className="py-4 flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${item.type === 'income' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                    {item.type === 'income' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                  </div>
                  <span className="font-medium text-white">{item.title}</span>
                </td>
                <td className="py-4 text-slate-400">{item.category}</td>
                <td className="py-4 text-slate-400">{item.date}</td>
                <td className={`py-4 text-right font-semibold ${item.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {item.type === 'income' ? `+ ${item.value}` : `- ${item.value}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}