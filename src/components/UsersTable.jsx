export default function UsersTable() {
  return (
    <div className="bg-white shadow rounded-lg overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4">User</th>
            <th className="p-4">Email</th>
            <th className="p-4">Role</th>
            <th className="p-4">Status</th>
          </tr>
        </thead>

        <tbody>
          {[1, 2, 3, 4].map((i) => (
            <tr key={i} className="border-t">
              <td className="p-4">User {i}</td>
              <td className="p-4">user{i}@mail.com</td>
              <td className="p-4">Admin</td>
              <td className="p-4">
                <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600">
                  Active
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
