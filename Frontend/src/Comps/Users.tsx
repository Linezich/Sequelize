import  type { UserTableProps } from "../interfaces/users"

function UserTable({ users ,onEdit ,onDelete }: UserTableProps) {
  return (
    <div className="bg-white shadow rounded-lg p-24">
      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left text-gray-500 text-sm border-b">
            <th className="py-3">ID</th>
            <th className="py-3">NAME</th>
            <th className="py-3">EMAIL</th>
            <th className="py-3 text-right">ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-b m-9 bg-center hover:bg-gray-50">
              <td className="py-3">{user.id}</td>
              <td className="py-3">{user.name}</td>
              <td className="py-3">{user.email}</td>

              <td className="py-3 text-right">
                <button className="text-blue-600 mr-3" onClick={() => onEdit(user)}>Edit</button>
                <button className="text-red-600" onClick={() => onDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserTable
