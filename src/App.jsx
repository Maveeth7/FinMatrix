import { useState } from "react";
import dataJson from "../src/data.json";
import AssetsTable from "../src/components/AssetTable.jsx";
import AddYearModal from "../src/components/AddYearModel.jsx";
import Sidebar from "../src/components/SideBar.jsx";
function App() {
  const [data, setData] = useState(dataJson);
  const [open, setOpen] = useState(false);

  const addNewYear = (formData) => {
    const newEntry = {
      year: "2025-03-31",
      nature: "STANDALONE",
      stated_on: "2025-03-31",
      filing_type: "XBRL",
      filing_standard: "Schedule III",
      bs: {
        assets: formData,
        subTotals: {}
      }
    };

    // Add new year at beginning
    setData([newEntry, ...data]);
  };

  return (
    <div className="flex">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="flex-1 bg-gray-100 min-h-screen">

        {/* HEADER */}
        <div className="bg-purple-900 text-white p-4 text-lg font-semibold">
          finmatrix
        </div>

        <div className="p-6">

          {/* COMPANY CARD */}
          <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center mb-4">
            
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="font-semibold text-gray-700">
                FLEMING LABORATORIES LIMITED
              </span>
            </div>

            <button
              onClick={() => setOpen(true)}
              className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm"
            >
              Add Latest Year Financials
            </button>

          </div>

          {/* TABLE */}
          <AssetsTable data={data} />

          {/* MODAL */}
          {open && (
            <AddYearModal
              onClose={() => setOpen(false)}
              onSubmit={addNewYear}
            />
          )}

        </div>
      </div>
    </div>
  );
}

export default App;