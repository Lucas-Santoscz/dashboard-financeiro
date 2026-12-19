import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Card from './components/Card'
import TransactionsTable from './components/TransactionsTable'
import AddTransactionForm from './components/AddTransactionForm'
import { DollarSign, ArrowUpRight, ArrowDownLeft } from 'lucide-react'

export default function App() {
  // Busca as transações salvas ou carrega o padrão
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('dashboard_transactions')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        console.error(e)
      }
    }
    return [
      { id: 1, title: 'Projeto Freelance Web', category: 'Trabalho', value: 'R$ 3500.00', rawValue: 3500.00, type: 'income', date: '04/08/2026' },
      { id: 2, title: 'Supermercado', category: 'Alimentação', value: 'R$ 420.50', rawValue: 420.50, type: 'expense', date: '03/08/2026' },
    ]
  })

  // Salva no navegador toda vez que a lista de transações mudar
  useEffect(() => {
    localStorage.setItem('dashboard_transactions', JSON.stringify(transactions))
  }, [transactions])

  const handleAddTransaction = (newTransaction) => {
    setTransactions([newTransaction, ...transactions])
  }

  // CÁLCULOS DINÂMICOS
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + (t.rawValue || parseFloat(t.value.replace('R$ ', '')) || 0), 0)

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + (t.rawValue || parseFloat(t.value.replace('R$ ', '')) || 0), 0)

  const totalBalance = totalIncome - totalExpense

  const formatCurrency = (val) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  return (
    <div className="flex min-h-screen bg-slate-900 text-white">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-white mb-2">Visão Geral</h1>
        <p className="text-slate-400 mb-8">Bem-vindo ao seu painel de controle financeiro.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card 
            title="Saldo Total" 
            amount={formatCurrency(totalBalance)} 
            icon={DollarSign} 
            color="bg-blue-600" 
          />
          <Card 
            title="Receitas do Mês" 
            amount={formatCurrency(totalIncome)} 
            icon={ArrowUpRight} 
            color="bg-emerald-600" 
          />
          <Card 
            title="Despesas do Mês" 
            amount={formatCurrency(totalExpense)} 
            icon={ArrowDownLeft} 
            color="bg-rose-600" 
          />
        </div>

        <AddTransactionForm onAddTransaction={handleAddTransaction} />
        <TransactionsTable transactions={transactions} />
      </main>
    </div>
  )
}