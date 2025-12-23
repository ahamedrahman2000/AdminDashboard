export default function Topbar() {
  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">Admin</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="Admin avatar"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </header>
  );
}
