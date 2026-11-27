
const stats = [
  { title: "Today's Sales", value: "Rs. 0" },
  { title: "Total Orders", value: "0" },
  { title: "Active Tables", value: "0" },
  { title: "Low Stock Items", value: "0" },
];

const modules = [
  "Point of Sale",
  "Orders",
  "Kitchen Display",
  "Tables",
  "Menu Management",
  "Billing",
  "Inventory",
  "Staff",
  "Customers",
  "Expenses",
  "Reports",
  "Settings",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-5 text-slate-900">
      <header className="mb-6 rounded-xl bg-slate-950 p-6 text-white">
        <p className="text-sm">SMART RESTAURANT OS</p>
        <h1 className="mt-2 text-3xl font-bold">Dashboard</h1>
        <p className="mt-2 text-sm text-slate-300">
          Welcome to your restaurant
        </p>
      </header>

      <h2 className="mb-3 text-xl font-bold">Today's Overview</h2>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.title} className="rounded-xl bg-white p-4 shadow">
            <p className="text-sm text-slate-500">{item.title}</p>
            <p className="mt-2 text-xl font-bold">{item.value}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-3 mt-8 text-xl font-bold">Restaurant Modules</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {modules.map((module) => (
          <div key={module} className="rounded-xl bg-white p-4 shadow">
            {module}
          </div>
        ))}
      </div>
    </main>
  );
}
