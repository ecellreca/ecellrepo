import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

const AdminUsers = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .order("created_at", { ascending: false });
        if (!error) {
            setUsers(data);
        }
    };

    return (
        <div className="space-y-10">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-xl">
                <h2 className="text-2xl font-semibold text-yellow-300 mb-6">
                    All Users ({users.length})
                </h2>
                {users.length === 0 ? (
                    <p className="text-white/60">No users found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-white/20">
                                    <th className="pb-3 text-yellow-300 font-semibold">Name</th>
                                    <th className="pb-3 text-yellow-300 font-semibold">User ID</th>
                                    <th className="pb-3 text-yellow-300 font-semibold">Branch</th>
                                    <th className="pb-3 text-yellow-300 font-semibold">Year</th>
                                    <th className="pb-3 text-yellow-300 font-semibold">Roll No</th>
                                    <th className="pb-3 text-yellow-300 font-semibold">Phone</th>
                                    <th className="pb-3 text-yellow-300 font-semibold">Role</th>
                                    <th className="pb-3 text-yellow-300 font-semibold">Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="border-b border-white/10 hover:bg-white/5 transition-all"
                                    >
                                        <td className="py-3 text-white font-medium">{user.name || "N/A"}</td>
                                        <td className="py-3 text-white/60 text-xs font-mono">{user.id?.substring(0, 8) || "N/A"}...</td>
                                        <td className="py-3 text-white/70 text-sm">{user.branch || "N/A"}</td>
                                        <td className="py-3 text-white/70 text-sm">{user.year || "N/A"}</td>
                                        <td className="py-3 text-white/70 text-sm">{user.roll_no || "N/A"}</td>
                                        <td className="py-3 text-white/70 text-sm">{user.phone || "N/A"}</td>
                                        <td className="py-3">
                                            <span className={`px-2 py-1 rounded text-xs font-semibold ${user.role === "admin"
                                                ? "bg-yellow-400/20 text-yellow-300"
                                                : "bg-white/10 text-white/70"
                                                }`}>
                                                {user.role || "user"}
                                            </span>
                                        </td>
                                        <td className="py-3 text-white/60 text-xs">
                                            {user.created_at
                                                ? new Date(user.created_at).toLocaleDateString()
                                                : "N/A"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminUsers;
