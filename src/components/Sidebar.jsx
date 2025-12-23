export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen hidden md:block">
      <div className="p-6 text-2xl font-bold border-b border-gray-700">
        Admin Panel
      </div>

      <nav className="p-4 space-y-2">
        {["Dashboard", "Users", "Products", "Orders", "Analytics", "Settings"].map(
          (item, index) => (
            <div
              key={index}
              className="px-4 py-2 rounded cursor-pointer hover:bg-gray-700"
            >
              {item}
            </div>
          )
        )}
      </nav>
    </aside>
  );
}
