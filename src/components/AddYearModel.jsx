import { useState } from "react";

const fields = [
  "tangible_assets",
  "intangible_assets",
  "tangible_assets_capital_work_in_progress",
  "intangible_assets_under_development",
  "noncurrent_investments",
  "deferred_tax_assets_net",
  "long_term_loans_and_advances",
  "other_noncurrent_assets",
  "inventories",
  "trade_receivables",
  "cash_and_bank_balances",
  "short_term_loans_and_advances",
  "other_current_assets",
  "given_assets_total"
];

function AddYearModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({});

  const handleChange = (field, value) => {
    setForm({
      ...form,
      [field]: Number(value)
    });
  };

  const handleSubmit = () => {
    // Basic validation
    for (let key of fields) {
      if (form[key] === undefined) {
        alert("Please fill all fields");
        return;
      }
    }

    onSubmit(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">

      <div className="bg-white p-6 rounded-xl w-[500px] max-h-[80vh] overflow-y-auto">
        
        <h2 className="text-lg font-semibold mb-4">
          Add Financial Data (31 MAR 2025)
        </h2>

        {fields.map((field, i) => (
          <input
            key={i}
            type="text"
            placeholder={field.replaceAll("_", " ").toUpperCase()}
            className="border p-2 mb-2 w-full rounded"
            onChange={(e) =>
              handleChange(field, e.target.value)
            }
          />
        ))}

        <div className="flex justify-end gap-2 mt-3">
          
          <button
            onClick={onClose}
            className="border px-3 py-1 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-purple-600 text-white px-3 py-1 rounded"
          >
            Submit
          </button>

        </div>

      </div>
    </div>
  );
}

export default AddYearModal;