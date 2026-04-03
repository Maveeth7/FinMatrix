import React from "react";
import { FaFilePdf } from "react-icons/fa";
import { jsPDF } from "jspdf";
function formatNumber(num) {
  if (num === null || num === undefined) return "0.00";
  return num.toLocaleString("en-IN");
}

function formatYear(date) {
  const year = new Date(date).getFullYear();
  return `31 MAR ${year}`;
}

function AssetsTable({ data }) {
    const downloadPDF = (yearData) => {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(16);
  doc.text("Financial Statement", 20, 20);

  // Year
  doc.setFontSize(12);
  doc.text(`Year: ${yearData.year}`, 20, 30);

  let y = 40;

  const assets = yearData.bs.assets;

  const rows = [
    ["Tangible Assets", assets.tangible_assets],
    ["Intangible Assets", assets.intangible_assets],
    ["Capital Work In Progress", assets.tangible_assets_capital_work_in_progress],
    ["Non Current Investments", assets.noncurrent_investments],
    ["Deferred Tax Assets", assets.deferred_tax_assets_net],
    ["Long Term Loans", assets.long_term_loans_and_advances],
    ["Other Non Current Assets", assets.other_noncurrent_assets],
    ["Inventories", assets.inventories],
    ["Trade Receivables", assets.trade_receivables],
    ["Cash & Bank", assets.cash_and_bank_balances],
    ["Short Term Loans", assets.short_term_loans_and_advances],
    ["Other Current Assets", assets.other_current_assets],
    ["Total Assets", assets.given_assets_total]
  ];

  // Print rows
  rows.forEach(([label, value]) => {
    doc.text(`${label}: ${value ?? 0}`, 20, y);
    y += 8;
  });

  // Save file
  doc.save(`Financial_${yearData.year}.pdf`);
};
  return (
    <div className="bg-white rounded-lg shadow">

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm border border-gray-300">

          {/* HEADER */}
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border text-left">Particulars</th>

              {data.map((d, i) => (
                <th key={i} className="p-3 border text-right cursor-pointer transition-transform duration-500 hover:text-blue-400 hover:scale-110" onClick={() => downloadPDF(d)}>
                  <div className="flex items-center justify-end gap-2 ">
                    <FaFilePdf className="text-red-500 "   />
                    {formatYear(d.year)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>

            {/* ASSETS */}
            <tr className="bg-gray-200 font-semibold">
              <td className="p-2 border">Assets</td>
              <td colSpan={data.length} className="border"> </td>
            </tr>

            {/* NET FIXED */}
            <tr className="bg-gray-100 font-semibold">
              <td className="p-2 border">Net Fixed Assets</td>
              <td colSpan={data.length}></td>
            </tr>

            {row("Tangible Assets", "tangible_assets", data)}
            {row("Intangible Assets", "intangible_assets", data)}

            {/* TOTAL NET FIXED */}
            <tr className="font-semibold">
              <td className="p-2 border">Total Net Fixed Assets</td>
              {data.map((d, i) => (
                <td key={i} className="p-2 border text-right">
                  {formatNumber(
                    (d.bs.assets.tangible_assets || 0) +
                    (d.bs.assets.intangible_assets || 0)
                  )}
                </td>
              ))}
            </tr>

            {/* CAPITAL WIP */}
            <tr className="bg-gray-100 font-semibold">
              <td className="p-2 border">Capital Work In Progress</td>
              <td colSpan={data.length}></td>
            </tr>

            {row(
              "Capital Work In Progress",
              "tangible_assets_capital_work_in_progress",
              data
            )}

            {/* OTHER NON CURRENT */}
            <tr className="bg-gray-100 font-semibold">
              <td className="p-2 border">Other Non-current Assets</td>
              <td colSpan={data.length}></td>
            </tr>

            {row("Non Current Investments", "noncurrent_investments", data)}
            {row("Net Deferred Tax Assets", "deferred_tax_assets_net", data)}
            {row("Long Term Loans", "long_term_loans_and_advances", data)}
            {row("Other Non Current Assets", "other_noncurrent_assets", data)}

            {/* TOTAL OTHER NON CURRENT */}
            <tr className="font-semibold">
              <td className="p-2 border">Total Other Non Current Assets</td>
              {data.map((d, i) => (
                <td key={i} className="p-2 border text-right">
                  {formatNumber(
                    (d.bs.assets.noncurrent_investments || 0) +
                    (d.bs.assets.long_term_loans_and_advances || 0) +
                    (d.bs.assets.other_noncurrent_assets || 0)
                  )}
                </td>
              ))}
            </tr>

            {/* CURRENT ASSETS */}
            <tr className="bg-gray-100 font-semibold">
              <td className="p-2 border">Current Assets</td>
              <td colSpan={data.length}></td>
            </tr>

            {row("Inventories", "inventories", data)}
            {row("Trade Receivables", "trade_receivables", data)}
            {row("Cash & Bank", "cash_and_bank_balances", data)}
            {row("Short Term Loans", "short_term_loans_and_advances", data)}
            {row("Other Current Assets", "other_current_assets", data)}

            {/* TOTAL ASSETS */}
            <tr className="bg-gray-300 font-bold">
              <td className="p-2 border">Total Assets</td>
              {data.map((d, i) => (
                <td key={i} className="p-2 border text-right">
                  {formatNumber(d.bs.assets.given_assets_total)}
                </td>
              ))}
            </tr>

          </tbody>
        </table>
      </div>
    </div>
  );
}

function row(label, key, data) {
  return (
    <tr>
      <td className="p-2 border">{label}</td>
      {data.map((d, i) => (
        <td key={i} className="p-2 border text-right">
          {d.bs.assets[key] !== null && d.bs.assets[key] !== undefined
            ? d.bs.assets[key].toLocaleString("en-IN")
            : "0.00"}
        </td>
      ))}
    </tr>
  );
}

export default AssetsTable;