import { useState } from "react";

type CategoryType = "INCOME" | "EXPENSE";

interface Category {
  id: number;
  name: string;
  type: CategoryType;
}

// Futuramente: virá da API → GET /categories
const mockCategories: Category[] = [
  { id: 1, name: "Salário", type: "INCOME" },
  { id: 2, name: "Freelance", type: "INCOME" },
  { id: 3, name: "Alimentação", type: "EXPENSE" },
  { id: 4, name: "Transporte", type: "EXPENSE" },
  { id: 5, name: "Saúde", type: "EXPENSE" },
];

interface CategoryFormData {
  name: string;
  type: CategoryType;
}

const emptyForm: CategoryFormData = { name: "", type: "EXPENSE" };

export function Categories() {
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);
  const [form, setForm] = useState<CategoryFormData>(emptyForm);
  const [error, setError] = useState("");

  // Futuramente: substituir por → GET /categories
  function openCreate() {
    setEditingCategory(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  }

  // Futuramente: substituir por → GET /categories/:id para preencher o form
  function openEdit(category: Category) {
    setEditingCategory(category);
    setForm({ name: category.name, type: category.type });
    setError("");
    setModalOpen(true);
  }

  function openDelete(category: Category) {
    setDeletingCategory(category);
    setDeleteModalOpen(true);
  }

  // Futuramente: substituir por → POST /categories ou PUT /categories/:id
  function handleSubmit() {
    if (!form.name.trim()) {
      setError("O nome da categoria é obrigatório.");
      return;
    }

    if (editingCategory) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingCategory.id ? { ...c, name: form.name, type: form.type } : c
        )
      );
    } else {
      const newCategory: Category = {
        id: Date.now(),
        name: form.name,
        type: form.type,
      };
      setCategories((prev) => [...prev, newCategory]);
    }

    setModalOpen(false);
    setForm(emptyForm);
  }

  // Futuramente: substituir por → DELETE /categories/:id
  function handleDelete() {
    if (!deletingCategory) return;
    setCategories((prev) => prev.filter((c) => c.id !== deletingCategory.id));
    setDeleteModalOpen(false);
    setDeletingCategory(null);
  }

  const incomeCategories = categories.filter((c) => c.type === "INCOME");
  const expenseCategories = categories.filter((c) => c.type === "EXPENSE");

  return (
    <div>
      {/* Cabeçalho */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Categorias</h2>
          <p className="text-gray-400 text-sm mt-1">Organize suas finanças por categorias</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Nova categoria
        </button>
      </div>

      {/* Tabelas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Receitas */}
        <div className="bg-white rounded-2xl border border-gray-100">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <h3 className="text-sm font-semibold text-gray-700">Receitas</h3>
            <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
              {incomeCategories.length}
            </span>
          </div>

          {incomeCategories.length === 0 ? (
            <div className="px-6 py-10 text-center text-gray-300 text-sm">
              Nenhuma categoria de receita cadastrada.
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="text-xs text-gray-400 uppercase">
                  <th className="text-left px-6 py-3">Nome</th>
                  <th className="text-right px-6 py-3">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {incomeCategories.map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-3.5 text-sm text-gray-700">{category.name}</td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(category)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                          title="Editar"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                          </svg>
                        </button>
                        <button
                          onClick={() => openDelete(category)}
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

        {/* Despesas */}
        <div className="bg-white rounded-2xl border border-gray-100">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100">
            <div className="w-2 h-2 rounded-full bg-red-400" />
            <h3 className="text-sm font-semibold text-gray-700">Despesas</h3>
            <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
              {expenseCategories.length}
            </span>
          </div>

          {expenseCategories.length === 0 ? (
            <div className="px-6 py-10 text-center text-gray-300 text-sm">
              Nenhuma categoria de despesa cadastrada.
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="text-xs text-gray-400 uppercase">
                  <th className="text-left px-6 py-3">Nome</th>
                  <th className="text-right px-6 py-3">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {expenseCategories.map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-3.5 text-sm text-gray-700">{category.name}</td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(category)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                          title="Editar"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                          </svg>
                        </button>
                        <button
                          onClick={() => openDelete(category)}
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

      </div>

      {/* ===== MODAL CRIAR / EDITAR ===== */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">

            <h3 className="text-lg font-bold text-gray-800 mb-1">
              {editingCategory ? "Editar categoria" : "Nova categoria"}
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              {editingCategory ? "Atualize os dados da categoria." : "Preencha os dados da nova categoria."}
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Nome</label>
                <input
                  type="text"
                  placeholder="Ex: Alimentação"
                  value={form.name}
                  onChange={(e) => { setForm((f) => ({ ...f, name: e.target.value })); setError(""); }}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
              </div>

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
                {editingCategory ? "Salvar alterações" : "Criar categoria"}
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

            <h3 className="text-lg font-bold text-gray-800 mb-2">Excluir categoria</h3>
            <p className="text-gray-400 text-sm mb-6">
              Tem certeza que deseja excluir{" "}
              <span className="font-semibold text-gray-600">"{deletingCategory?.name}"</span>?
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