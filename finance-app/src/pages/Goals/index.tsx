import { useState } from "react";

interface Goal {
  id: number;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
}

interface GoalFormData {
  name: string;
  targetAmount: string;
  currentAmount: string;
  deadline: string;
}

// Futuramente: virá da API → GET /goals
const mockGoals: Goal[] = [
  { id: 1, name: "Comprar notebook", targetAmount: 5000, currentAmount: 1500, deadline: "2025-12-31" },
  { id: 2, name: "Viagem", targetAmount: 8000, currentAmount: 3200, deadline: "2025-10-01" },
  { id: 3, name: "Reserva de emergência", targetAmount: 15000, currentAmount: 6000, deadline: "2026-06-01" },
  { id: 4, name: "Comprar carro", targetAmount: 40000, currentAmount: 8000, deadline: "2027-01-01" },
];

const emptyForm: GoalFormData = {
  name: "",
  targetAmount: "",
  currentAmount: "",
  deadline: "",
};

function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
}

function getProgress(current: number, target: number): number {
  return Math.min(Math.round((current / target) * 100), 100);
}

function getProgressColor(progress: number): string {
  if (progress >= 100) return "bg-green-500";
  if (progress >= 60) return "bg-blue-500";
  if (progress >= 30) return "bg-amber-400";
  return "bg-red-400";
}

function getProgressTextColor(progress: number): string {
  if (progress >= 100) return "text-green-600";
  if (progress >= 60) return "text-blue-600";
  if (progress >= 30) return "text-amber-500";
  return "text-red-500";
}

export function Goals() {
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [deletingGoal, setDeletingGoal] = useState<Goal | null>(null);
  const [form, setForm] = useState<GoalFormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<GoalFormData>>({});

  // Futuramente: GET /goals
  function openCreate() {
    setEditingGoal(null);
    setForm(emptyForm);
    setErrors({});
    setModalOpen(true);
  }

  // Futuramente: GET /goals/:id
  function openEdit(goal: Goal) {
    setEditingGoal(goal);
    setForm({
      name: goal.name,
      targetAmount: goal.targetAmount.toString(),
      currentAmount: goal.currentAmount.toString(),
      deadline: goal.deadline,
    });
    setErrors({});
    setModalOpen(true);
  }

  function openDelete(goal: Goal) {
    setDeletingGoal(goal);
    setDeleteModalOpen(true);
  }

  function validate(): boolean {
    const newErrors: Partial<GoalFormData> = {};
    if (!form.name.trim()) newErrors.name = "Nome obrigatório";
    if (!form.targetAmount || Number(form.targetAmount) <= 0) newErrors.targetAmount = "Valor alvo deve ser positivo";
    if (form.currentAmount && Number(form.currentAmount) < 0) newErrors.currentAmount = "Valor atual não pode ser negativo";
    if (!form.deadline) newErrors.deadline = "Data limite obrigatória";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // Futuramente: POST /goals ou PUT /goals/:id
  function handleSubmit() {
    if (!validate()) return;

    if (editingGoal) {
      setGoals((prev) =>
        prev.map((g) =>
          g.id === editingGoal.id
            ? { ...g, name: form.name, targetAmount: Number(form.targetAmount), currentAmount: Number(form.currentAmount), deadline: form.deadline }
            : g
        )
      );
    } else {
      const newGoal: Goal = {
        id: Date.now(),
        name: form.name,
        targetAmount: Number(form.targetAmount),
        currentAmount: Number(form.currentAmount) || 0,
        deadline: form.deadline,
      };
      setGoals((prev) => [...prev, newGoal]);
    }

    setModalOpen(false);
    setForm(emptyForm);
  }

  // Futuramente: DELETE /goals/:id
  function handleDelete() {
    if (!deletingGoal) return;
    setGoals((prev) => prev.filter((g) => g.id !== deletingGoal.id));
    setDeleteModalOpen(false);
    setDeletingGoal(null);
  }

  return (
    <div>

      {/* Cabeçalho */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Metas</h2>
          <p className="text-gray-400 text-sm mt-1">Defina e acompanhe suas metas financeiras</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Nova meta
        </button>
      </div>

      {/* Cards de metas */}
      {goals.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center text-gray-300 text-sm">
          Nenhuma meta cadastrada ainda.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
          {goals.map((goal) => {
            const progress = getProgress(goal.currentAmount, goal.targetAmount);
            const progressColor = getProgressColor(progress);
            const progressTextColor = getProgressTextColor(progress);

            return (
              <div key={goal.id} className="bg-white rounded-2xl border border-gray-100 p-6">

                {/* Topo */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-gray-800">{goal.name}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">Prazo: {formatDate(goal.deadline)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(goal)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                      title="Editar"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                      </svg>
                    </button>
                    <button
                      onClick={() => openDelete(goal)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                      title="Excluir"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Valores */}
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Valor atual</p>
                    <p className={`text-lg font-bold ${progressTextColor}`}>
                      {formatCurrency(goal.currentAmount)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 mb-0.5">Valor alvo</p>
                    <p className="text-lg font-bold text-gray-700">
                      {formatCurrency(goal.targetAmount)}
                    </p>
                  </div>
                </div>

                {/* Barra de progresso */}
                <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${progressColor}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Percentual e faltante */}
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold ${progressTextColor}`}>
                    {progress}% concluído
                  </span>
                  {progress < 100 && (
                    <span className="text-xs text-gray-400">
                      Faltam {formatCurrency(goal.targetAmount - goal.currentAmount)}
                    </span>
                  )}
                  {progress >= 100 && (
                    <span className="text-xs text-green-600 font-semibold">
                      ✓ Meta atingida!
                    </span>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* ===== MODAL CRIAR / EDITAR ===== */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">

            <h3 className="text-lg font-bold text-gray-800 mb-1">
              {editingGoal ? "Editar meta" : "Nova meta"}
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              {editingGoal ? "Atualize os dados da meta." : "Preencha os dados da nova meta."}
            </p>

            <div className="space-y-4">

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Nome</label>
                <input
                  type="text"
                  placeholder="Ex: Comprar notebook"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Valor alvo (R$)</label>
                <input
                  type="number"
                  placeholder="0,00"
                  min="0"
                  step="0.01"
                  value={form.targetAmount}
                  onChange={(e) => setForm((f) => ({ ...f, targetAmount: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                {errors.targetAmount && <p className="text-red-400 text-xs mt-1">{errors.targetAmount}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Valor atual (R$) <span className="text-gray-300 font-normal">— opcional</span>
                </label>
                <input
                  type="number"
                  placeholder="0,00"
                  min="0"
                  step="0.01"
                  value={form.currentAmount}
                  onChange={(e) => setForm((f) => ({ ...f, currentAmount: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                {errors.currentAmount && <p className="text-red-400 text-xs mt-1">{errors.currentAmount}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Data limite</label>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-600"
                />
                {errors.deadline && <p className="text-red-400 text-xs mt-1">{errors.deadline}</p>}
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
                {editingGoal ? "Salvar alterações" : "Criar meta"}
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

            <h3 className="text-lg font-bold text-gray-800 mb-2">Excluir meta</h3>
            <p className="text-gray-400 text-sm mb-6">
              Tem certeza que deseja excluir{" "}
              <span className="font-semibold text-gray-600">"{deletingGoal?.name}"</span>?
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