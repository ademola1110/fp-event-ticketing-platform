import React from "react";

const AdminDashboardCard = ({
  title,
  value,
  icon: Icon,
  color = "bg-blue-600",
}) => {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition duration-300 p-6">
      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <p className="text-gray-500 text-sm truncate">{title}</p>

          <h2 className="text-3xl font-bold mt-1 truncate">{value}</h2>
        </div>

        <div
          className={`${color} h-14 w-14 rounded-full flex items-center justify-center flex-shrink-0 ml-4`}
        >
          <Icon size={28} className="text-white" />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardCard;
