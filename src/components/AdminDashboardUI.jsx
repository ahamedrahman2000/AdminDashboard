export default function AdminDashboardUI({
  activeTab,
  onTabChange,

  users,
  products,
  orders,

  searchValue,
  onSearch,

  onAdd,
  onEdit,
  onDelete,
}) {
  return (
    <div className="min-h-screen flex bg-gray-100">

     
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-6">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>

        {["users", "products", "orders"].map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`block w-full text-left px-3 py-2 rounded ${
              activeTab === tab ? "bg-gray-700" : "hover:bg-gray-800"
            }`}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </aside>

    
      <main className="flex-1 p-8 space-y-6">

       
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold capitalize">
            {activeTab} Management
          </h1>
          <button
            onClick={onAdd}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Add {activeTab}
          </button>
        </div>

       
        <input
          value={searchValue}
          onChange={onSearch}
          placeholder={`Search ${activeTab}...`}
          className="border px-4 py-2 rounded w-full max-w-sm"
        />

       
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-200">
              <tr>
                {activeTab === "users" && (
                  <>
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Role</th>
                  </>
                )}

                {activeTab === "products" && (
                  <>
                    <th className="p-3">Product</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Category</th>
                  </>
                )}

                {activeTab === "orders" && (
                  <>
                    <th className="p-3">Order ID</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Status</th>
                  </>
                )}

                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {(activeTab === "users" ? users :
                activeTab === "products" ? products :
                orders).map((item, index) => (
                <tr key={index} className="border-t">
                  {activeTab === "users" && (
                    <>
                      <td className="p-3">{item.name}</td>
                      <td className="p-3">{item.email}</td>
                      <td className="p-3">{item.role}</td>
                    </>
                  )}

                  {activeTab === "products" && (
                    <>
                      <td className="p-3">{item.name}</td>
                      <td className="p-3">${item.price}</td>
                      <td className="p-3">{item.category}</td>
                    </>
                  )}

                  {activeTab === "orders" && (
                    <>
                      <td className="p-3">{item.id}</td>
                      <td className="p-3">{item.customer}</td>
                      <td className="p-3">{item.status}</td>
                    </>
                  )}

                  <td className="p-3 text-center space-x-3">
                    <button
                      onClick={() => onEdit(index)}
                      className="text-blue-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(index)}
                      className="text-red-500"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {(activeTab === "users" && users.length === 0) ||
              (activeTab === "products" && products.length === 0) ||
              (activeTab === "orders" && orders.length === 0) ? (
                <tr>
                  <td colSpan="4" className="text-center p-4 text-gray-500">
                    No data found
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
