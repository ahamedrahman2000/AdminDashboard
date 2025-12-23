import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatsCard from "../components/StatsCard";
import UsersTable from "../components/UsersTable";

export default function AdminDashboard() {
  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <main className="p-6 space-y-6"> 
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard title="Users" value="1,240" />
            <StatsCard title="Orders" value="320" />
            <StatsCard title="Revenue" value="$12,400" />
            <StatsCard title="Products" value="85" />
          </div>
 
          <div>
            <h2 className="text-lg font-semibold mb-4">Users</h2>
            <UsersTable />
          </div>
        </main>
      </div>
    </div>
  );
}
