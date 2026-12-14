import React from "react";
import ReactECharts from "echarts-for-react";

const UsersOverviewChart = ({ stats }) => {
  const customersCount =
    stats.customers ??
    Math.max(0, (stats.totalUsers || 0) - (stats.farmers || 0) - (stats.experts || 0));

  const option = {
    title: {
      text: "Users Stats",
      left: "center",
    },
    tooltip: {
      trigger: "item",
    },
    legend: {
      top: "bottom",
    },
    series: [
      {
        name: "Users",
        type: "pie",
        radius: "60%",
        data: [
          { value: stats.farmers || 0, name: "Farmers" },
          { value: stats.experts || 0, name: "Agri Experts" },
          { value: customersCount, name: "Customers" },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
      },
    ],
  };

  return (
    <div className="p-5 bg-white rounded-xl shadow-sm border">
      <h3 className="font-semibold mb-4">👥 User Distribution</h3>

      <ReactECharts
        option={option}
        style={{ height: "300px", width: "100%" }}
      />
    </div>
  );
};

export default UsersOverviewChart;
