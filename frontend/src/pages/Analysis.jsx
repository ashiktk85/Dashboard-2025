import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Analysis() {
  const [timeRange, setTimeRange] = useState("7d");

  // Sample data for line chart - Sales over time
  const salesData = [
    { name: "Mon", sales: 4000, revenue: 2400 },
    { name: "Tue", sales: 3000, revenue: 1398 },
    { name: "Wed", sales: 2000, revenue: 9800 },
    { name: "Thu", sales: 2780, revenue: 3908 },
    { name: "Fri", sales: 1890, revenue: 4800 },
    { name: "Sat", sales: 2390, revenue: 3800 },
    { name: "Sun", sales: 3490, revenue: 4300 },
  ];

  // Sample data for bar chart - Products by category
  const categoryData = [
    { name: "Electronics", value: 847, color: "#8884d8" },
    { name: "Clothing", value: 623, color: "#82ca9d" },
    { name: "Home & Garden", value: 512, color: "#ffc658" },
    { name: "Sports", value: 438, color: "#ff7300" },
    { name: "Books", value: 427, color: "#8dd1e1" },
  ];

  // Sample data for pie chart - Stock status
  const stockData = [
    { name: "In Stock", value: 65, color: "#10b981" },
    { name: "Low Stock", value: 20, color: "#f59e0b" },
    { name: "Out of Stock", value: 15, color: "#ef4444" },
  ];

  // Sample data for area chart - Revenue trend
  const revenueData = [
    { month: "Jan", revenue: 45000 },
    { month: "Feb", revenue: 52000 },
    { month: "Mar", revenue: 48000 },
    { month: "Apr", revenue: 61000 },
    { month: "May", revenue: 55000 },
    { month: "Jun", revenue: 67000 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">
            View your business metrics and insights
          </p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 rounded-lg border border-border bg-background text-foreground"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Sales" value="$124,560" change="+12.5%" trend="up" />
        <StatCard title="Orders" value="2,847" change="+8.2%" trend="up" />
        <StatCard title="Avg. Order Value" value="$43.75" change="-2.3%" trend="down" />
        <StatCard title="Conversion Rate" value="3.24%" change="+0.5%" trend="up" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Line Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Sales & Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#8884d8"
                strokeWidth={2}
                name="Sales"
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#82ca9d"
                strokeWidth={2}
                name="Revenue"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Bar Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="revenue" fill="#8884d8" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Bar Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Products by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis dataKey="name" type="category" stroke="#9ca3af" width={100} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="value" fill="#8884d8" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Stock Status Pie Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Stock Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stockData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {stockData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Top Performing Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-sm font-medium text-muted-foreground pb-3">
                  Product Name
                </th>
                <th className="text-left text-sm font-medium text-muted-foreground pb-3">
                  Category
                </th>
                <th className="text-left text-sm font-medium text-muted-foreground pb-3">
                  Sales
                </th>
                <th className="text-left text-sm font-medium text-muted-foreground pb-3">
                  Revenue
                </th>
                <th className="text-left text-sm font-medium text-muted-foreground pb-3">
                  Growth
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "iPhone 15 Pro", category: "Electronics", sales: 245, revenue: "$244,755", growth: "+15%" },
                { name: "Nike Air Max", category: "Clothing", sales: 189, revenue: "$30,051", growth: "+22%" },
                { name: "Sony Headphones", category: "Electronics", sales: 156, revenue: "$54,444", growth: "+8%" },
                { name: "Coffee Maker", category: "Home", sales: 134, revenue: "$11,926", growth: "+5%" },
                { name: "Gaming Chair", category: "Home", sales: 98, revenue: "$19,600", growth: "+12%" },
              ].map((product, index) => (
                <tr key={index} className="border-b border-border last:border-0">
                  <td className="py-3 text-sm text-foreground">{product.name}</td>
                  <td className="py-3 text-sm text-muted-foreground">{product.category}</td>
                  <td className="py-3 text-sm text-foreground">{product.sales}</td>
                  <td className="py-3 text-sm text-foreground font-medium">{product.revenue}</td>
                  <td className="py-3 text-sm text-green-500">{product.growth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, trend }) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <span
          className={`text-xs font-medium ${trend === "up" ? "text-green-500" : "text-red-500"}`}
        >
          {change}
        </span>
      </div>
      <div className="text-2xl font-bold text-foreground">{value}</div>
    </div>
  );
}

