import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useAuth } from "../context/AuthProvider";
import Background from "../components/Background";
import AdminBlogs from "../components/admin/AdminBlogs";
import AdminTeam from "../components/admin/AdminTeam";
import AdminEvents from "../components/admin/AdminEvents";
import AdminGallery from "../components/admin/AdminGallery";
import AdminUsers from "../components/admin/AdminUsers";
import AdminRegistrations from "../components/admin/AdminRegistrations";

const uploadImage = async (file, folder) => {
  if (!file) return null;
  const fileExt = file.name.split(".").pop();
  const fileName = `${Math.random()}.${fileExt}`;
  const filePath = `${folder}/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from("images")
    .upload(filePath, file);

  if (uploadError) {
    throw uploadError;
  }

  const { data } = supabase.storage.from("images").getPublicUrl(filePath);
  return data.publicUrl;
};

const Admin = () => {
  const { profile, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("blogs");

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p>Loading admin panel...</p>
      </div>
    );
  }

  if (!profile || profile.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p>Access Denied. Admin only.</p>
      </div>
    );
  }

  return (
    <>
      <Background />
      <section className="px-4 py-16 text-white max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-yellow-300">
          Admin Dashboard
        </h1>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-10 flex-wrap justify-center">
          {["blogs", "team", "events", "gallery", "users", "registrations"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeTab === tab
                ? "bg-yellow-400 text-black"
                : "bg-white/10 hover:bg-white/20"
                }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "blogs" && <AdminBlogs uploadImage={uploadImage} />}
        {activeTab === "team" && <AdminTeam uploadImage={uploadImage} />}
        {activeTab === "events" && <AdminEvents uploadImage={uploadImage} />}
        {activeTab === "gallery" && <AdminGallery uploadImage={uploadImage} />}
        {activeTab === "users" && <AdminUsers />}
        {activeTab === "registrations" && <AdminRegistrations />}
      </section>
    </>
  );
};

export default Admin;
