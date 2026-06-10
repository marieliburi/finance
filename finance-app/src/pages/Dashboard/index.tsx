import { useNavigate } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line,
} from "recharts";

const cards = [
  {
    to: "/transactions",
    title: "Transações",
    description: "Registre e gerencie suas receitas e despesas",
    color: "border-blue-100 hover:border-blue-300 hover:bg-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-500",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75" />
      </svg>
    ),
  },
  {
    to: "/categories",
    title: "Categorias",
    description: "Organize suas finanças por categorias",
    color: "border-purple-100 hover:border-purple-300 hover:bg-purple-50",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-500",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L9.568 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
      </svg>
    ),
  },
  {
    to: "/reports",
    title: "Relatórios",
    description: "Gere relatórios financeiros em PDF",
    color: "border-amber-100 hover:border-amber-300 hover:bg-amber-50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-500",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
  {
    to: "/goals",
    title: "Metas",
    description: "Defina e acompanhe suas metas financeiras",
    color: "border-green-100 hover:border-green-300 hover:bg-green-50",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5" />
      </svg>
    ),
  },
];

interface FinancialSummary {
  income: number | null;
  expenses: number | null;
  balance: number | null;
}

// Futuramente: GET /summary
const summary: FinancialSummary = { income: null, expenses: null, balance: null };

// Futuramente: GET /reports/monthly
const mockMonthlySummary = [
  { month: "Jan", income: 4500, expenses: 1800 },
  { month: "Fev", income: 4500, expenses: 2100 },
  { month: "Mar", income: 5200, expenses: 1950 },
  { month: "Abr", income: 4500, expenses: 2400 },
  { month: "Mai", income: 4800, expenses: 2200 },
  { month: "Jun", income: 5300, expenses: 1700 },
];

// Futuramente: GET /reports/by-category?type=EXPENSE
const mockExpensesByCategory = [
  { category: "Alimentação", amount: 850 },
  { category: "Transporte", amount: 320 },
  { category: "Saúde", amount: 280 },
  { category: "Lazer", amount: 150 },
  { category: "Outros", amount: 100 },
];

const PIE_COLORS = ["#f87171", "#fbbf24", "#60a5fa", "#a78bfa", "#34d399"];

function formatCurrency(value: number | null): string {
  if (value === null) return "...";
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg px-4 py-3 text-sm">
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color }} className="text-xs">
          {p.name}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
}

function CustomPieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg px-4 py-3 text-sm">
      <p className="font-semibold text-gray-700">{payload[0].name}</p>
      <p className="text-xs text-gray-500">{formatCurrency(payload[0].value)}</p>
    </div>
  );
}

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Boas-vindas */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Olá, bem-vindo!</h2>
        <p className="text-gray-400 mt-1">Aqui está um resumo das suas finanças</p>
      </div>

      {/* Cards de navegação */}
      <div className="mb-10">
        <h3 className="text-gray-700 font-semibold text-base mb-4">O que você quer fazer?</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card) => (
            <button
              key={card.to}
              onClick={() => navigate(card.to)}
              className={`bg-white border-2 rounded-2xl p-6 text-left transition-all duration-200 cursor-pointer ${card.color}`}
            >
              <div className={`w-12 h-12 rounded-xl ${card.iconBg} ${card.iconColor} flex items-center justify-center mb-4`}>
                {card.icon}
              </div>
              <h3 className="text-gray-800 font-semibold text-base mb-1">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-snug">{card.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Cards financeiros */}
      <div className="mb-8">
        <h3 className="text-gray-700 font-semibold text-base mb-4">Resumo financeiro</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-500">Receitas</span>
              <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
            </div>
            <p className="text-2xl font-bold text-green-600">{formatCurrency(summary.income)}</p>
            <p className="text-xs text-gray-400 mt-1">Total do mês atual</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-500">Despesas</span>
              <div className="w-9 h-9 rounded-xl bg-red-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                </svg>
              </div>
            </div>
            <p className="text-2xl font-bold text-red-500">{formatCurrency(summary.expenses)}</p>
            <p className="text-xs text-gray-400 mt-1">Total do mês atual</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-500">Saldo</span>
              <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9v3" />
                </svg>
              </div>
            </div>
            <p className="text-2xl font-bold text-blue-600">{formatCurrency(summary.balance)}</p>
            <p className="text-xs text-gray-400 mt-1">Receitas menos despesas</p>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

        {/* Barras — Receitas x Despesas */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-6">Receitas x Despesas</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={mockMonthlySummary} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }} />
              <Bar dataKey="income" name="Receitas" fill="#22c55e" radius={[5, 5, 0, 0]} />
              <Bar dataKey="expenses" name="Despesas" fill="#f87171" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pizza — Gastos por categoria */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-6">Gastos por categoria</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={mockExpensesByCategory}
                dataKey="amount"
                nameKey="category"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {mockExpensesByCategory.map((_, index) => (
                  <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomPieTooltip />} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Linha — Evolução do saldo */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-6">Fluxo financeiro mensal</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={mockMonthlySummary.map((m) => ({ ...m, balance: m.income - m.expenses }))}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="balance" name="Saldo" stroke="#60a5fa" strokeWidth={2.5} dot={{ r: 4, fill: "#60a5fa" }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}