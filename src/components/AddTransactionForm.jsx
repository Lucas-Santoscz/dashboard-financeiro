import { useState } from 'react'

export default function AddTransactionForm({ onAddTransaction }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [type, setType] = useState('income')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title || !amount || !category) return

    const newTransaction = {
      id: Date.now(),
      title,
      category,
      value: `R$ ${parseFloat(amount).toFixed(2)}`,
      type,
      date: new Date().toLocaleDateString('pt-BR')
    }

    onAddTransaction(newTransaction)
    setTitle('')
    setAmount('')
    setCategory('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 border border-slate-700 rounded-xl p-6 mt-8">
      <h2 className="text-xl font-bold text-white mb-4">Nova Transação</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          placeholder="Descrição"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-white rounded-lg p-2.5 focus:outline-none focus:border-emerald-500"
        />
        <input
          type="number"
          placeholder="Valor (ex: 150)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-white rounded-lg p-2.5 focus:outline-none focus:border-emerald-500"
        />
        <input
          type="text"
          placeholder="Categoria"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-white rounded-lg p-2.5 focus:outline-none focus:border-emerald-500"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-white rounded-lg p-2.5 focus:outline-none focus:border-emerald-500"
        >
          <option value="income">Receita (+)</option>
          <option value="expense">Despesa (-)</option>
        </select>
      </div>
      <button
        type="submit"
        className="mt-4 w-full md:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition-colors"
      >
        Adicionar Transação
      </button>
    </form>
  )
}