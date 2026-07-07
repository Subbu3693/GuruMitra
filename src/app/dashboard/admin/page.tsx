"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { User, VerificationStatus } from "@/lib/store"; // keep types for now
import { LogOut, Users, UserCheck, Clock, Search, Filter } from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const { user: admin, loading, logout } = useUser();
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users");
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!loading && (!admin || admin.role !== "admin")) {
      router.push("/login");
    } else if (admin && admin.role === "admin") {
      fetchUsers();
    }
  }, [admin, loading, router]);

  const handleStatusUpdate = async (id: string, newStatus: VerificationStatus) => {
    try {
      await fetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="flex-1 flex items-center justify-center">Loading...</div>;
  if (!admin) return null;

  const parents = users.filter(u => u.role === "parent");
  const mentors = users.filter(u => u.role === "mentor");
  const pending = users.filter(u => u.status === "Pending Verification" || u.status === "Waiting for Verification" as any);

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.phone.includes(searchTerm) || (u.profileData.fullName || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || u.role === filterRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="flex-1 bg-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Panel</h1>
            <p className="text-slate-600">GuruMitra Operations Dashboard</p>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Parents", value: parents.length, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Total Mentors", value: mentors.length, icon: Users, color: "text-indigo-600", bg: "bg-indigo-50" },
            { label: "Pending Verification", value: pending.length, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
            { label: "Verified Users", value: users.length - pending.length, icon: UserCheck, color: "text-success-600", bg: "bg-success-50" },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* User Management */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-bold text-slate-900">User Management</h2>
            <div className="flex gap-4 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search name or phone..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>
              <select 
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="all">All Roles</option>
                <option value="parent">Parents</option>
                <option value="mentor">Mentors</option>
              </select>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 text-sm">
                  <th className="p-4 font-medium border-b border-slate-100">Name & Role</th>
                  <th className="p-4 font-medium border-b border-slate-100">Contact</th>
                  <th className="p-4 font-medium border-b border-slate-100">Details</th>
                  <th className="p-4 font-medium border-b border-slate-100">Status</th>
                  <th className="p-4 font-medium border-b border-slate-100">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-500">No users found</td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4">
                        <div className="font-semibold text-slate-900">{u.profileData.fullName}</div>
                        <div className="text-xs uppercase tracking-wider font-bold mt-1 text-slate-500">
                          {u.role}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm text-slate-900">{u.phone}</div>
                        <div className="text-xs text-slate-500 mt-1">{u.profileData.city}</div>
                      </td>
                      <td className="p-4">
                        {u.role === "parent" ? (
                          <div className="text-sm">
                            <span className="font-medium">Child:</span> {u.profileData.childName} (Class {u.profileData.childClass})
                          </div>
                        ) : (
                          <div className="text-sm">
                            <span className="font-medium">College:</span> {u.profileData.collegeName}
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${
                          u.status.includes("Pending") || u.status.includes("Waiting") ? "bg-amber-100 text-amber-700" :
                          u.status === "Verified" ? "bg-success-100 text-success-700" :
                          u.status === "Rejected" ? "bg-red-100 text-red-700" :
                          "bg-blue-100 text-blue-700"
                        }`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <select 
                          className="text-sm border border-slate-200 rounded-lg px-2 py-1 bg-white outline-none focus:border-primary-500"
                          value={u.status}
                          onChange={(e) => handleStatusUpdate(u.id, e.target.value as VerificationStatus)}
                        >
                          <option value="Pending Verification">Pending</option>
                          <option value="Verified">Verified</option>
                          <option value="Rejected">Rejected</option>
                          <option value="Finding Mentor">Finding Mentor</option>
                          <option value="Mentor Assigned">Mentor Assigned</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
