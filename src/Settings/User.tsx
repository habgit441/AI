import React, { useState } from "react";
import { Save, Edit2, Loader2 } from "lucide-react";

interface UserData {
  name: string;
  email: string;
  phone: string;
  professional: string;
  password?: string;
}

const UserSettings: React.FC = () => {
  // Mock user data (you will load this from backend / localStorage after login)
  const [user, setUser] = useState<UserData>({
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "+1234567890",
    professional: "Developer",
  });

  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<UserData>(user);
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // ⬇️ Simulate API call
    await new Promise((res) => setTimeout(res, 1500));
    setUser(formData);
    setIsSaving(false);
    setEditing(false);
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-slate-900 text-white rounded-xl shadow-lg border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">User Settings</h2>
        <button
          onClick={() => setEditing(!editing)}
          className="flex items-center space-x-2 px-3 py-2 rounded-md bg-purple-600 hover:bg-purple-500"
        >
          <Edit2 className="h-4 w-4" />
          <span>{editing ? "Cancel" : "Edit"}</span>
        </button>
      </div>

      {/* FORM */}
      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            disabled={!editing}
            onChange={handleChange}
            className="w-full p-2 rounded bg-slate-800 border border-slate-600 focus:border-purple-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            disabled={!editing}
            onChange={handleChange}
            className="w-full p-2 rounded bg-slate-800 border border-slate-600 focus:border-purple-500"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm mb-1">Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            disabled={!editing}
            onChange={handleChange}
            className="w-full p-2 rounded bg-slate-800 border border-slate-600 focus:border-purple-500"
          />
        </div>

        {/* Profession */}
        <div>
          <label className="block text-sm mb-1">Profession</label>
          <select
            name="professional"
            value={formData.professional}
            disabled={!editing}
            onChange={handleChange}
            className="w-full p-2 rounded bg-slate-800 border border-slate-600 focus:border-purple-500"
          >
            <option value="">Select profession</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
            <option value="Teacher">Teacher</option>
            <option value="Student">Student</option>
          </select>
        </div>

        {/* Change password (optional) */}
        {editing && (
          <div>
            <label className="block text-sm mb-1">New Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter new password"
              onChange={handleChange}
              className="w-full p-2 rounded bg-slate-800 border border-slate-600 focus:border-purple-500"
            />
          </div>
        )}
      </div>

      {/* SAVE BUTTON */}
      {editing && (
        <div className="mt-6">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full flex items-center justify-center p-3 rounded-lg bg-green-600 hover:bg-green-500 text-white font-semibold disabled:opacity-50"
          >
            {isSaving ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <Save className="h-5 w-5 mr-2" />}
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      )}
    </div>
  );
};

export default UserSettings;
