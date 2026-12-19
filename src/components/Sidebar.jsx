import { LayoutDashboard, Wallet, ArrowUpRight, ArrowDownLeft, Settings, FileText } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-700 min-h-screen p-4 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-8 px-2">
          <Wallet className="w-8 h-8 text-emerald-400" />
          <span className="text-xl font-bold text-white">Meu Financeiro</span>
        </div>

        <nav className="space-y-2">
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-200 bg-slate-700 rounded-lg font-medium">
            <LayoutDashboard className="w-5 h-5 text-emerald-400" />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-slate-700/50 hover:text-slate-200 rounded-lg transition-colors">
            <ArrowUpRight className="w-5 h-5 text-emerald-500" />
            Receitas
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-slate-700/50 hover:text-slate-200 rounded-lg transition-colors">
            <ArrowDownLeft className="w-5 h-5 text-rose-500" />
            Despesas
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-slate-700/50 hover:text-slate-200 rounded-lg transition-colors">
            <FileText className="w-5 h-5 text-rose-500" />
            Relatórios
          </a>
        </nav>
      </div>

      <div className="border-t border-slate-700 pt-4">
        <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-slate-700/50 hover:text-slate-200 rounded-lg transition-colors">
          <Settings className="w-5 h-5" />
          Configurações
        </a>
      </div>
    </aside>
  )
}