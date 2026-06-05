import { useState, useEffect, useCallback } from "react";
import UserTable from "./Comps/Users";
import UserForm from "./Comps/UserForm";
import type { User } from "./API/Connect";

import { fetchUsers, postUser, updateUser, deleteUser, type CreateUser } from "./API/Connect";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [editingUser, setEditingUser] = useState<User | null>(null);

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const fetchedUsers = await fetchUsers();
      setUsers(fetchedUsers);
    } catch (err) {
      console.error("Failed to load users:", err);
      setError("Failed to load users from the server.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleAddOrUpdateUser = async (userPayload: CreateUser) => {
    try {
      if (editingUser) {
        await updateUser(editingUser.id, userPayload);
        setEditingUser(null);
      } else {
        await postUser(userPayload);
      }
      await loadUsers();
    } catch (err) {
      console.error("Failed to save user:", err);
      alert("Failed to save user.");
    }
  };

  const handleDeleteUser = async (id: number) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await deleteUser(id);
      await loadUsers();
    } catch (err) {
      console.error("Failed to delete user:", err);
      alert("Failed to delete user.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 p-4 md:p-8 flex flex-col items-center font-sans">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit transition-all duration-300">
          <h2 className="text-xl font-bold mb-6 text-slate-800 tracking-tight">
            {editingUser ? "Modify User Record" : "Register New User"}
          </h2>
          <UserForm 
            onSubmit={handleAddOrUpdateUser} 
            initialData={editingUser} 
            onCancel={() => setEditingUser(null)} 
          />
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">System Directory</h2>
            <button 
              onClick={loadUsers}
              disabled={isLoading}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg transition-colors duration-200"
            >
              {isLoading ? "Synchronizing..." : "Refresh Dataset"}
            </button>
          </div>

          <div className="flex-grow overflow-auto">
            {isLoading && users.length === 0 ? (
              <div className="flex justify-center items-center py-12 text-slate-500 font-medium animate-pulse">
                Establishing connection...
              </div>
            ) : error ? (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-100 font-medium">{error}</div>
            ) : users.length === 0 ? (
              <div className="flex justify-center items-center py-12 text-slate-500 italic">
                No user records located.
              </div>
            ) : (
              <UserTable 
                users={users} 
                onEdit={setEditingUser} 
                onDelete={handleDeleteUser} 
              />
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
