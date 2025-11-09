import { useState } from "react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
   
      {/* Main Content */}
      <main className="p-6">
      <div className="pb-4">
        <h1>Overview</h1>
      </div>
        {/* You could conditionally render based on activeTab here */}
        {activeTab === "overview" && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <StatCard title="Total Products" value="2,847" change="+12.5%" trend="up" />
              <StatCard title="Revenue" value="$45,231" change="+8.2%" trend="up" />
              <StatCard title="Low Stock Items" value="23" change="-4.3%" trend="down" />
              <StatCard title="Orders Today" value="156" change="+23.1%" trend="up" />
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Chart Section */}
              <div className="lg:col-span-2">
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-foreground">Revenue Overview</h2>
                    <select className="px-3 py-1.5 bg-secondary text-foreground text-sm rounded-lg border border-border">
                      <option>Last 12 hours</option>
                      <option>Last 24 hours</option>
                      <option>Last 7 days</option>
                      <option>Last 30 days</option>
                    </select>
                  </div>
                  <RevenueChart />
                </div>

                {/* Products Table */}
                <div className="bg-card border border-border rounded-lg p-6 mt-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4">Recent Products</h2>
                  <ProductTable />
                </div>
              </div>

              {/* Sidebar Quick Info */}
              <div className="space-y-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-sm font-semibold text-foreground mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <ActionButton icon="📦" label="Add Product" />
                    <ActionButton icon="📊" label="View Reports" />
                    <ActionButton icon="🔔" label="Notifications" />
                    <ActionButton icon="⚙️" label="Settings" />
                  </div>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-sm font-semibold text-foreground mb-4">Top Categories</h3>
                  <div className="space-y-3">
                    <CategoryItem name="Electronics" count="847" percentage="30" />
                    <CategoryItem name="Clothing" count="623" percentage="22" />
                    <CategoryItem name="Home & Garden" count="512" percentage="18" />
                    <CategoryItem name="Sports" count="438" percentage="15" />
                    <CategoryItem name="Books" count="427" percentage="15" />
                  </div>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-sm font-semibold text-foreground mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <ActivityItem action="New product added" description="iPhone 15 Pro" time="2 min ago" />
                    <ActivityItem action="Stock updated" description="Nike Air Max 270" time="15 min ago" />
                    <ActivityItem action="Order shipped" description="Order #12847" time="1 hour ago" />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {/* Add content for other tabs: analytics/inventory/settings as needed */}
      </main>
    </div>
  );
}

function StatCard({ title, value, change, trend }) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <span className={`text-xs font-medium ${trend === "up" ? "text-green-500" : "text-red-500"}`}>{change}</span>
      </div>
      <div className="text-2xl font-bold text-foreground">{value}</div>
    </div>
  );
}

function RevenueChart() {
  const data = [
    { label: "00:00", value: 20 },
    { label: "04:00", value: 45 },
    { label: "08:00", value: 70 },
    { label: "12:00", value: 55 },
    { label: "16:00", value: 80 },
    { label: "20:00", value: 65 },
    { label: "24:00", value: 40 },
  ];

  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-2 h-64">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full bg-secondary rounded-t-lg relative" style={{ height: "100%" }}>
              <div
                className="absolute bottom-0 w-full bg-primary rounded-t-lg transition-all duration-300"
                style={{ height: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-6 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-sm text-muted-foreground">Revenue</span>
        </div>
      </div>
    </div>
  );
}

function ProductTable() {
  const products = [
    { name: "iPhone 15 Pro", category: "Electronics", stock: 45, price: "$999", status: "In Stock" },
    { name: "Nike Air Max", category: "Clothing", stock: 12, price: "$159", status: "Low Stock" },
    { name: "Sony Headphones", category: "Electronics", stock: 78, price: "$349", status: "In Stock" },
    { name: "Coffee Maker", category: "Home", stock: 0, price: "$89", status: "Out of Stock" },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left text-xs font-medium text-muted-foreground pb-3">Product</th>
            <th className="text-left text-xs font-medium text-muted-foreground pb-3">Category</th>
            <th className="text-left text-xs font-medium text-muted-foreground pb-3">Stock</th>
            <th className="text-left text-xs font-medium text-muted-foreground pb-3">Price</th>
            <th className="text-left text-xs font-medium text-muted-foreground pb-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={index} className="border-b border-border last:border-0">
              <td className="py-3 text-sm text-foreground">{product.name}</td>
              <td className="py-3 text-sm text-muted-foreground">{product.category}</td>
              <td className="py-3 text-sm text-muted-foreground">{product.stock}</td>
              <td className="py-3 text-sm text-foreground font-medium">{product.price}</td>
              <td className="py-3">
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    product.status === "In Stock"
                      ? "bg-green-500/10 text-green-500"
                      : product.status === "Low Stock"
                      ? "bg-yellow-500/10 text-yellow-500"
                      : "bg-red-500/10 text-red-500"
                  }`}
                >
                  {product.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ActionButton({ icon, label }) {
  return (
    <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-foreground hover:bg-secondary rounded-lg transition-colors">
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function CategoryItem({ name, count, percentage }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span className="text-foreground">{name}</span>
        <span className="text-muted-foreground">{count}</span>
      </div>
      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function ActivityItem({ action, description, time }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground">{action}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
        <p className="text-xs text-muted-foreground mt-1">{time}</p>
      </div>
    </div>
  );
}
