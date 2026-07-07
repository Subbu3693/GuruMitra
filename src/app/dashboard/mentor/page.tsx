"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { LogOut, User as UserIcon, LifeBuoy, FileText } from "lucide-react";

export default function MentorDashboard() {
  const router = useRouter();
  const { user, loading, logout } = useUser();

  useEffect(() => {
    if (!loading && (!user || user.role !== "mentor")) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) return <div className="flex-1 flex items-center justify-center">Loading...</div>;
  if (!user) return null;

  return (
    <div className="flex-1 bg-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Mentor Dashboard</h1>
            <p className="text-slate-600">Welcome, {user.profileData.fullName}</p>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <FileText className="w-24 h-24" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Verification Status</h2>
              
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                {user.status === "Waiting for Verification" && (
                  <span className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse" />
                  </span>
                )}
                {user.status === "Verified" && (
                  <span className="w-12 h-12 bg-success-100 text-success-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 bg-success-500 rounded-full" />
                  </span>
                )}
                
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg">{user.status}</h3>
                  <p className="text-slate-600 text-sm">
                    {user.status === "Waiting for Verification" && "Your profile is under review. We verify all college IDs and details before activating accounts."}
                    {user.status === "Verified" && "Your profile is active. Our team will contact you when a suitable parent match is found."}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Profile Snapshot</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-500 block">College</span>
                  <span className="font-medium text-slate-900">{user.profileData.collegeName}</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-500 block">Subjects</span>
                  <span className="font-medium text-slate-900">{user.profileData.subjectsCanTeach}</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-500 block">Experience</span>
                  <span className="font-medium text-slate-900">{user.profileData.teachingExperience}</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-500 block">Location</span>
                  <span className="font-medium text-slate-900">{user.profileData.area}, {user.profileData.city}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <button className="w-full flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-primary-200 hover:shadow-md transition-all group text-left">
              <div className="w-10 h-10 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                <UserIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-semibold text-slate-900">My Profile</span>
                <span className="text-sm text-slate-500">View & Edit details</span>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-primary-200 hover:shadow-md transition-all group text-left">
              <div className="w-10 h-10 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                <LifeBuoy className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-semibold text-slate-900">Support</span>
                <span className="text-sm text-slate-500">Contact GuruMitra Team</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
