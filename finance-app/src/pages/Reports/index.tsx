import { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// Futuramente: GET /transactions?type=INCOME&month=&year=
const mockIncome = [
  { description: "Salário", category: "Salário", date: "2025-06-01", amount: 4500 },
  { description: "Freelance site", category: "Freelance", date: "2025-06-05", amount: 800 },
];

// Futuramente: GET /transactions?type=EXPENSE&month=&year=
const mockExpenses = [
  { description: "Supermercado", category: "Alimentação", date: "2025-06-03", amount: 350 },
  { description: "Uber", category: "Transporte", date: "2025-06-04", amount: 45 },
  { description: "Farmácia", category: "Saúde", date: "2025-06-06", amount: 120 },
];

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

const availableYears = ["2025", "2024"];

function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
}

export function Reports() {
  const [filterMonth, setFilterMonth] = useState("06");
  const [filterYear, setFilterYear] = useState("2025");

  const totalIncome = mockIncome.reduce((s, t) => s + t.amount, 0);
  const totalExpenses = mockExpenses.reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpenses;

  const selectedMonthLabel = months.find((m) => m.value === filterMonth)?.label ?? "";

  // Futuramente: chamar jsPDF para gerar o PDF com os dados da API
  function handleGeneratePDF() {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // ── Cabeçalho ──
    doc.setFillColor(22, 163, 74); // green-600
    doc.rect(0, 0, pageWidth, 28, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Finance", 14, 12);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Relatório Mensal — ${selectedMonthLabel} / ${filterYear}`, 14, 21);

    doc.setTextColor(255, 255, 255);
    const geradoEm = `Gerado em: ${new Date().toLocaleDateString("pt-BR")}`;
    doc.text(geradoEm, pageWidth - 14, 21, { align: "right" });

    // ── Cards resumo ──
    let y = 38;
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(55, 65, 81);

    const cardW = (pageWidth - 42) / 3;

    // Receitas
    doc.setFillColor(240, 253, 244);
    doc.roundedRect(14, y, cardW, 22, 3, 3, "F");
    doc.setTextColor(22, 163, 74);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("TOTAL RECEITAS", 14 + cardW / 2, y + 7, { align: "center" });
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text(formatCurrency(totalIncome), 14 + cardW / 2, y + 16, { align: "center" });

    // Despesas
    const card2x = 14 + cardW + 7;
    doc.setFillColor(254, 242, 242);
    doc.roundedRect(card2x, y, cardW, 22, 3, 3, "F");
    doc.setTextColor(239, 68, 68);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("TOTAL DESPESAS", card2x + cardW / 2, y + 7, { align: "center" });
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text(formatCurrency(totalExpenses), card2x + cardW / 2, y + 16, { align: "center" });

    // Saldo
    const card3x = 14 + (cardW + 7) * 2;
    doc.setFillColor(239, 246, 255);
    doc.roundedRect(card3x, y, cardW, 22, 3, 3, "F");
    doc.setTextColor(balance >= 0 ? 37 : 239, balance >= 0 ? 99 : 68, balance >= 0 ? 235 : 68);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("SALDO", card3x + cardW / 2, y + 7, { align: "center" });
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text(formatCurrency(balance), card3x + cardW / 2, y + 16, { align: "center" });

    y += 32;

    // ── Tabela Receitas ──
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(22, 163, 74);
    doc.text("Receitas", 14, y);
    y += 4;

    autoTable(doc, {
      startY: y,
      head: [["Descrição", "Categoria", "Data", "Valor"]],
      body: mockIncome.map((item) => [
        item.description,
        item.category,
        formatDate(item.date),
        formatCurrency(item.amount),
      ]),
      foot: [["", "", "Total", formatCurrency(totalIncome)]],
      headStyles: { fillColor: [22, 163, 74], textColor: 255, fontStyle: "bold", fontSize: 9 },
      footStyles: { fillColor: [240, 253, 244], textColor: [22, 163, 74], fontStyle: "bold", fontSize: 9 },
      bodyStyles: { fontSize: 9, textColor: [55, 65, 81] },
      alternateRowStyles: { fillColor: [249, 250, 251] },
      columnStyles: { 3: { halign: "right" } },
      margin: { left: 14, right: 14 },
      showFoot: "lastPage",
    });

    y = (doc as any).lastAutoTable.finalY + 12;

    // ── Tabela Despesas ──
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(239, 68, 68);
    doc.text("Despesas", 14, y);
    y += 4;

    autoTable(doc, {
      startY: y,
      head: [["Descrição", "Categoria", "Data", "Valor"]],
      body: mockExpenses.map((item) => [
        item.description,
        item.category,
        formatDate(item.date),
        formatCurrency(item.amount),
      ]),
      foot: [["", "", "Total", formatCurrency(totalExpenses)]],
      headStyles: { fillColor: [239, 68, 68], textColor: 255, fontStyle: "bold", fontSize: 9 },
      footStyles: { fillColor: [254, 242, 242], textColor: [239, 68, 68], fontStyle: "bold", fontSize: 9 },
      bodyStyles: { fontSize: 9, textColor: [55, 65, 81] },
      alternateRowStyles: { fillColor: [249, 250, 251] },
      columnStyles: { 3: { halign: "right" } },
      margin: { left: 14, right: 14 },
      showFoot: "lastPage",
    });

    // ── Rodapé ──
    const pageHeight = doc.internal.pageSize.getHeight();
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(156, 163, 175);
    doc.text("Finance — Sistema de Gestão Financeira Pessoal", pageWidth / 2, pageHeight - 8, { align: "center" });

    // ── Download ──
    doc.save(`relatorio-${selectedMonthLabel.toLowerCase()}-${filterYear}.pdf`);
  }

  return (
    <div>
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Relatórios</h2>
          <p className="text-gray-400 text-sm mt-1">Gere relatórios mensais das suas finanças</p>
        </div>

        {/* Filtros + botão */}
        <div className="flex items-center gap-3">
          <select
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-600"
          >
            {months.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>

          <select
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-600"
          >
            {availableYears.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>

          <button
            onClick={handleGeneratePDF}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Gerar PDF
          </button>
        </div>
      </div>

      {/* Cards resumo */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">Total Receitas</span>
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(totalIncome)}</p>
          <p className="text-xs text-gray-400 mt-1">{selectedMonthLabel} {filterYear}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">Total Despesas</span>
            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-red-500">{formatCurrency(totalExpenses)}</p>
          <p className="text-xs text-gray-400 mt-1">{selectedMonthLabel} {filterYear}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">Saldo</span>
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9v3" />
              </svg>
            </div>
          </div>
          <p className={`text-2xl font-bold ${balance >= 0 ? "text-blue-600" : "text-red-500"}`}>
            {formatCurrency(balance)}
          </p>
          <p className="text-xs text-gray-400 mt-1">{selectedMonthLabel} {filterYear}</p>
        </div>
      </div>

      {/* Tabela Receitas */}
      <div className="bg-white rounded-2xl border border-gray-100 mb-6">
        <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <h3 className="text-sm font-semibold text-gray-700">Receitas</h3>
          <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            {mockIncome.length} lançamentos
          </span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-xs text-gray-400 uppercase border-b border-gray-50">
              <th className="text-left px-6 py-3">Descrição</th>
              <th className="text-left px-6 py-3">Categoria</th>
              <th className="text-left px-6 py-3">Data</th>
              <th className="text-right px-6 py-3">Valor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {mockIncome.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3.5 text-sm text-gray-700">{item.description}</td>
                <td className="px-6 py-3.5 text-sm text-gray-500">{item.category}</td>
                <td className="px-6 py-3.5 text-sm text-gray-500">{formatDate(item.date)}</td>
                <td className="px-6 py-3.5 text-sm font-semibold text-green-600 text-right">
                  + {formatCurrency(item.amount)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-gray-100 bg-green-50">
              <td colSpan={3} className="px-6 py-3 text-sm font-semibold text-gray-600">Total</td>
              <td className="px-6 py-3 text-sm font-bold text-green-600 text-right">
                {formatCurrency(totalIncome)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Tabela Despesas */}
      <div className="bg-white rounded-2xl border border-gray-100">
        <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <h3 className="text-sm font-semibold text-gray-700">Despesas</h3>
          <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            {mockExpenses.length} lançamentos
          </span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-xs text-gray-400 uppercase border-b border-gray-50">
              <th className="text-left px-6 py-3">Descrição</th>
              <th className="text-left px-6 py-3">Categoria</th>
              <th className="text-left px-6 py-3">Data</th>
              <th className="text-right px-6 py-3">Valor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {mockExpenses.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3.5 text-sm text-gray-700">{item.description}</td>
                <td className="px-6 py-3.5 text-sm text-gray-500">{item.category}</td>
                <td className="px-6 py-3.5 text-sm text-gray-500">{formatDate(item.date)}</td>
                <td className="px-6 py-3.5 text-sm font-semibold text-red-500 text-right">
                  - {formatCurrency(item.amount)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-gray-100 bg-red-50">
              <td colSpan={3} className="px-6 py-3 text-sm font-semibold text-gray-600">Total</td>
              <td className="px-6 py-3 text-sm font-bold text-red-500 text-right">
                {formatCurrency(totalExpenses)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

    </div>
  );
}