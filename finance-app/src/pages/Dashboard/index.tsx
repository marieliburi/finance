import { useNavigate } from "react-router-dom";

const cards = [
  {
    to: "/transactions",
    title: "Transações",
    description: "Registre e gerencie suas receitas e despesas",
    color: "border-blue-100 hover:border-blue-300 hover:bg-blue-50",
    iconBg: "bg-blue-100",
  },
  {
    to: "/categories",
    title: "Categorias",
    description: "Organize suas finanças por categorias",
    color: "border-purple-100 hover:border-purple-300 hover:bg-purple-50",
    iconBg: "bg-purple-100",
  },
  {
    to: "/reports",
    title: "Relatórios",
    description: "Visualize gráficos e resumos financeiros",
    color: "border-amber-100 hover:border-amber-300 hover:bg-amber-50",
    iconBg: "bg-amber-100",
  },
  {
    to: "/goals",
    title: "Metas",
    description: "Defina e acompanhe suas metas financeiras",
    color: "border-green-100 hover:border-green-300 hover:bg-green-50",
    iconBg: "bg-green-100",
  },
];

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Boas-vindas */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800">Olá, bem-vindo!</h2>
        <p className="text-gray-400 mt-1">O que você quer fazer hoje?</p>
      </div>

      {/* Cards de navegação */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <button
            key={card.to}
            onClick={() => navigate(card.to)}
            className={`bg-white border-2 rounded-2xl p-6 text-left transition-all duration-200 cursor-pointer ${card.color}`}
          >
            <h3 className="text-gray-800 font-semibold text-base mb-1">{card.title}</h3>
            <p className="text-gray-400 text-sm leading-snug">{card.description}</p>
          </button>
        ))}
      </div>

      {/* Aviso dashboard */}
      <div className="mt-10 bg-green-50 border border-green-100 rounded-2xl p-5 flex items-center gap-4">
        <span className="text-3xl">🚧</span>
        <div>
          <p className="text-green-800 font-semibold text-sm">Dashboard em construção</p>
          <p className="text-green-600 text-xs mt-0.5">
            Em breve você verá gráficos de receitas, despesas e saldo aqui.
          </p>
        </div>
      </div>
    </div>
  );
}