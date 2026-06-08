import { useState } from "react";

type TransactionType = "INCOME" | "EXPENSE";

interface Transaction {
  id: number;
  description: string;
  amount: number;
  category: string;
  type: TransactionType;
  date: string;
}

interface TransactionFormData {
  description: string;
  amount: string;
  category: string;
  type: TransactionType;
  date: string;
}

// Futuramente: virá da API → GET /transactions
const mockTransactions: Transaction[] = [
  { id: 1, description: "Salário", amount: 4500, category: "Salário", type: "INCOME", date: "2025-06-01" },
  { id: 2, description: "Freelance site", amount: 800, category: "Freelance", type: "INCOME", date: "2025-06-05" },
  { id: 3, description: "Supermercado", amount: 350, category: "Alimentação", type: "EXPENSE", date: "2025-06-03" },
  { id: 4, description: "Uber", amount: 45, category: "Transporte", type: "EXPENSE", date: "2025-06-04" },
  { id: 5, description: "Farmácia", amount: 120, category: "Saúde", type: "EXPENSE", date: "2025-06-06" },
];

// Futuramente: virá da API → GET /categories
const mockCategories = ["Salário", "Freelance", "Alimentação", "Transporte", "Saúde"];

const emptyForm: TransactionFormData = {
  description: "",
  amount: "",
  category: "",
  type: "EXPENSE",
  date: "",
};

function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
}

export function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [deletingTransaction, setDeletingTransaction] = useState<Transaction | null>(null);
  const [form, setForm] = useState<TransactionFormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<TransactionFormData>>({});

  // Filtros — Futuramente: enviar como params → GET /transactions?period=&category=&type=
  const [filterType, setFilterType] = useState<"ALL" | TransactionType>("ALL");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterMonth, setFilterMonth] = useState("ALL");
  const [filterYear, setFilterYear] = useState("ALL");

  function openCreate() {
    setEditingTransaction(null);
    setForm(emptyForm);
    setErrors({});
    setModalOpen(true);
  }

  // Futuramente: GET /transactions/:id
  function openEdit(transaction: Transaction) {
    setEditingTransaction(transaction);
    setForm({
      description: transaction.description,
      amount: transaction.amount.toString(),
      category: transaction.category,
      type: transaction.type,
      date: transaction.date,
    });
    setErrors({});
    setModalOpen(true);
  }

  function openDelete(transaction: Transaction) {
    setDeletingTransaction(transaction);
    setDeleteModalOpen(true);
  }

  function validate(): boolean {
    const newErrors: Partial<TransactionFormData> = {};
    if (!form.description.trim()) newErrors.description = "Descrição obrigatória";
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      newErrors.amount = "Valor deve ser positivo";
    if (!form.category) newErrors.category = "Selecione uma categoria";
    if (!form.date) newErrors.date = "Data obrigatória";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // Futuramente: POST /transactions ou PUT /transactions/:id
  function handleSubmit() {
    if (!validate()) return;

    if (editingTransaction) {
      setTransactions((prev) =>
        prev.map((t) =>
          t.id === editingTransaction.id
            ? { ...t, description: form.description, amount: Number(form.amount), category: form.category, type: form.type, date: form.date }
            : t
        )
      );
    } else {
      const newTransaction: Transaction = {
        id: Date.now(),
        description: form.description,
        amount: Number(form.amount),
        category: form.category,
        type: form.type,
        date: form.date,
      };
      setTransactions((prev) => [...prev, newTransaction]);
    }

    setModalOpen(false);
    setForm(emptyForm);
  }

  // Futuramente: DELETE /transactions/:id
  function handleDelete() {
    if (!deletingTransaction) return;
    setTransactions((prev) => prev.filter((t) => t.id !== deletingTransaction.id));
    setDeleteModalOpen(false);
    setDeletingTransaction(null);
  }

  // Anos disponíveis — futuramente virão dos dados da API
  const availableYears = Array.from(
    new Set(transactions.map((t) => t.date.split("-")[0]))
  ).sort((a, b) => Number(b) - Number(a));

  const months = [
    { value: "01", label: "Janeiro" },
    { value: "02", label: "Fevereiro" },
    { value: "03", label: "Março" },
    { value: "04", label: "Abril" },
    { value: "05", label: "Maio" },
    { value: "06", label: "Junho" },
    { value: "07", label: "Julho" },
    { value: "08", label: "Agosto" },
    { value: "09", label: "Setembro" },
    { value: "10", label: "Outubro" },
    { value: "11", label: "Novembro" },
    { value: "12", label: "Dezembro" },
  ];

  // Filtros aplicados localmente — futuramente via API
  const filtered = transactions.filter((t) => {
    const [year, month] = t.date.split("-");
    const matchType = filterType === "ALL" || t.type === filterType;
    const matchCategory = !filterCategory || t.category === filterCategory;
    const matchYear = filterYear === "ALL" || year === filterYear;
    const matchMonth = filterMonth === "ALL" || month === filterMonth;
    return matchType && matchCategory && matchYear && matchMonth;
  });

  const totalIncome = filtered.filter((t) => t.type === "INCOME").reduce((s, t) => s + t.amount, 0);
  const totalExpense = filtered.filter((t) => t.type === "EXPENSE").reduce((s, t) => s + t.amount, 0);

  return (
    <div>
      {/* Cabeçalho */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Transações</h2>
          <p className="text-gray-400 text-sm mt-1">Gerencie suas receitas e despesas</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Nova transação
        </button>
      </div>

      {/* Cards resumo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-gray-400">Total Receitas</p>
            <p className="text-lg font-bold text-green-600">{formatCurrency(totalIncome)}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-gray-400">Total Despesas</p>
            <p className="text-lg font-bold text-red-500">{formatCurrency(totalExpense)}</p>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Filtro tipo */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Tipo</label>
            <div className="flex gap-2">
              {(["ALL", "INCOME", "EXPENSE"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setFilterType(t)}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-colors
              ${filterType === t
                      ? t === "ALL" ? "border-gray-400 bg-gray-100 text-gray-700"
                        : t === "INCOME" ? "border-green-500 bg-green-50 text-green-700"
                          : "border-red-400 bg-red-50 text-red-600"
                      : "border-gray-200 text-gray-400 hover:border-gray-300"
                    }`}
                >
                  {t === "ALL" ? "Todos" : t === "INCOME" ? "Receitas" : "Despesas"}
                </button>
              ))}
            </div>
          </div>

          {/* Filtro categoria */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Categoria</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-600"
            >
              <option value="">Todas</option>
              {mockCategories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Filtro ano */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Ano</label>
            <select
              value={filterYear}
              onChange={(e) => {
                setFilterYear(e.target.value);
                setFilterMonth("ALL"); // reseta mês ao trocar ano
              }}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-600"
            >
              <option value="ALL">Todos os anos</option>
              {availableYears.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* Filtro mês — só aparece se um ano for selecionado */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Mês</label>
            <select
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              disabled={filterYear === "ALL"}
              className={`w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-600 transition-opacity
          ${filterYear === "ALL" ? "opacity-40 cursor-not-allowed" : ""}`}
            >
              <option value="ALL">Todos os meses</option>
              {months.map((m) => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-2xl border border-gray-100">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-300 text-sm">
            Nenhuma transação encontrada.
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="text-xs text-gray-400 uppercase border-b border-gray-100">
                <th className="text-left px-6 py-4">Descrição</th>
                <th className="text-left px-6 py-4">Categoria</th>
                <th className="text-left px-6 py-4">Data</th>
                <th className="text-left px-6 py-4">Tipo</th>
                <th className="text-right px-6 py-4">Valor</th>
                <th className="text-right px-6 py-4">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-700 font-medium">{transaction.description}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{transaction.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{formatDate(transaction.date)}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full
                      ${transaction.type === "INCOME"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                      }`}>
                      {transaction.type === "INCOME" ? "Receita" : "Despesa"}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-sm font-bold text-right
                    ${transaction.type === "INCOME" ? "text-green-600" : "text-red-500"}`}>
                    {transaction.type === "EXPENSE" ? "- " : "+ "}
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(transaction)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                        title="Editar"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                        </svg>
                      </button>
                      <button
                        onClick={() => openDelete(transaction)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        title="Excluir"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ===== MODAL CRIAR / EDITAR ===== */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">

            <h3 className="text-lg font-bold text-gray-800 mb-1">
              {editingTransaction ? "Editar transação" : "Nova transação"}
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              {editingTransaction ? "Atualize os dados da transação." : "Preencha os dados da nova transação."}
            </p>

            <div className="space-y-4">

              {/* Descrição */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Descrição</label>
                <input
                  type="text"
                  placeholder="Ex: Supermercado"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
              </div>

              {/* Valor */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Valor (R$)</label>
                <input
                  type="number"
                  placeholder="0,00"
                  min="0"
                  step="0.01"
                  value={form.amount}
                  onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                {errors.amount && <p className="text-red-400 text-xs mt-1">{errors.amount}</p>}
              </div>

              {/* Categoria */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Categoria</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-600"
                >
                  <option value="">Selecione uma categoria</option>
                  {mockCategories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category}</p>}
              </div>

              {/* Tipo */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Tipo</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, type: "INCOME" }))}
                    className={`py-2.5 rounded-xl text-sm font-medium border-2 transition-colors
                      ${form.type === "INCOME"
                        ? "border-green-500 bg-green-50 text-green-700"
                        : "border-gray-200 text-gray-400 hover:border-gray-300"
                      }`}
                  >
                    Receita
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, type: "EXPENSE" }))}
                    className={`py-2.5 rounded-xl text-sm font-medium border-2 transition-colors
                      ${form.type === "EXPENSE"
                        ? "border-red-400 bg-red-50 text-red-600"
                        : "border-gray-200 text-gray-400 hover:border-gray-300"
                      }`}
                  >
                    Despesa
                  </button>
                </div>
              </div>

              {/* Data */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Data</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-600"
                />
                {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
              </div>

            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setModalOpen(false)}
                className="flex-1 border border-gray-200 text-gray-500 hover:bg-gray-50 py-2.5 rounded-xl text-sm font-medium transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors"
              >
                {editingTransaction ? "Salvar alterações" : "Criar transação"}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ===== MODAL CONFIRMAR EXCLUSÃO ===== */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-8 text-center">

            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </div>

            <h3 className="text-lg font-bold text-gray-800 mb-2">Excluir transação</h3>
            <p className="text-gray-400 text-sm mb-6">
              Tem certeza que deseja excluir{" "}
              <span className="font-semibold text-gray-600">"{deletingTransaction?.description}"</span>?
              Essa ação não pode ser desfeita.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="flex-1 border border-gray-200 text-gray-500 hover:bg-gray-50 py-2.5 rounded-xl text-sm font-medium transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors"
              >
                Excluir
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}