import { useState, useEffect } from "react";
import type { CreateUser, User } from "../API/Connect";

export interface UserFormProps {
  onSubmit: (user: CreateUser) => void;
  initialData: User | null;
  onCancel: () => void;
}

function UserForm({ onSubmit, initialData, onCancel }: UserFormProps) {
  const [username, setUsername] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  useEffect(() => {
    if (initialData) {
      setUsername(initialData.username);
      setName(initialData.name);
      setEmail(initialData.email);
      setPassword(initialData.password || "");
    } else {
      setUsername("");
      setName("");
      setEmail("");
      setPassword("");
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim() || !name.trim() || !email.trim() || !password.trim()) {
      alert("All fields are required.");
      return;
    }

    onSubmit({
      username: username.trim(),
      name: name.trim(),
      email: email.trim(),
      password: password.trim(),
    });

    if (!initialData) {
      setUsername("");
      setName("");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold text-slate-700">Username</label>
        <input
          type="text"
          className="border px-3 py-2 rounded-lg bg-slate-50"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold text-slate-700">
          Full Name
        </label>
        <input
          type="text"
          className="border px-3 py-2 rounded-lg bg-slate-50"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold text-slate-700">
          Email Address
        </label>
        <input
          type="email"
          className="border px-3 py-2 rounded-lg bg-slate-50"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold text-slate-700">Password</label>
        <input
          type="password"
          placeholder={initialData ? "Leave blank to keep current" : ""}
          className="border px-3 py-2 rounded-lg bg-slate-50"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="flex gap-3 mt-2">
        <button
          type="submit"
          className="flex-1 bg-slate-800 text-white font-semibold py-2.5 rounded-lg hover:bg-slate-700"
        >
          {initialData ? "Commit Changes" : "Submit"}
        </button>
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-red-100 text-red-700 font-semibold py-2.5 rounded-lg hover:bg-red-200"
          >
            Abort
          </button>
        )}
      </div>
    </form>
  );
}

export default UserForm;
