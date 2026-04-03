import {
  FaFlag,
  FaChartBar,
  FaUsers,
  FaRupeeSign,
  FaStar,
  FaFileAlt,
  FaChartPie,
  FaProjectDiagram,
  FaBalanceScale,
  FaClipboardList,
  FaFileInvoice,
  FaMicrochip
} from "react-icons/fa";

const menuItems = [
  { icon: <FaFlag /> },
  { icon: <FaChartBar /> },
  { icon: <FaUsers /> },
  { icon: <FaRupeeSign /> },
  { icon: <FaStar /> },
  { icon: <FaChartBar />, active: true }, // active one (like screenshot)
  { icon: <FaFileAlt /> },
  { icon: <FaChartPie /> },
  { icon: <FaProjectDiagram /> },
  { icon: <FaBalanceScale /> },
  { icon: <FaClipboardList /> },
  { icon: <FaFileInvoice /> },
  { icon: <FaMicrochip /> }
];

function Sidebar() {
  return (
    <div className="w-16 bg-white h-screen shadow flex flex-col items-center py-4">
      
      {menuItems.map((item, index) => (
        <div
          key={index}
          className={`relative w-full flex justify-center mb-4 cursor-pointer`}
        >
          
          {/* ACTIVE LEFT INDICATOR */}
          {item.active && (
            <div className="absolute left-0 top-0 h-full w-1 bg-purple-700 rounded-r"></div>
          )}

          {/* ICON CONTAINER */}
          <div
            className={`p-3 rounded-lg transition-all duration-200
              ${item.active 
                ? "bg-purple-100 text-purple-700" 
                : "text-gray-400 hover:bg-gray-100 hover:text-purple-600"
              }`}
          >
            {item.icon}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;