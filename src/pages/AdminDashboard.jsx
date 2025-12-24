import AdminDashboardUI from "../components/AdminDashboardUI";

export default function AdminDashboardPage() {
  const users = [
    { name: "John Doe", email: "john@gmail.com", role: "admin" },
    { name: "Jane Smith", email: "jane@gmail.com", role: "user" },
  ];

  const products = [
    { name: "Laptop", price: 900, category: "Electronics" },
    { name: "Shoes", price: 120, category: "Fashion" },
  ];

  const orders = [
    { id: "ORD001", customer: "John Doe", status: "Pending" },
    { id: "ORD002", customer: "Jane Smith", status: "Completed" },
  ];

  return (
    <AdminDashboardUI
      activeTab="users"
      users={users}
      products={products}
      orders={orders}
      searchValue=""
      onSearch={() => {}}
      onTabChange={() => {}}
      onAdd={() => {}}
      onEdit={() => {}}
      onDelete={() => {}}
    />
  );
}