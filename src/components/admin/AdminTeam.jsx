import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

const emptyMember = {
    name: "",
    post: "",
    category: "",
    email: "",
    photo_url: "",
    priority: ""
};

const AdminTeam = ({ uploadImage }) => {
    const [teamMembers, setTeamMembers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [memberForm, setMemberForm] = useState(emptyMember);
    const [memberImageFile, setMemberImageFile] = useState(null);
    const [editingMemberId, setEditingMemberId] = useState(null);

    useEffect(() => {
        loadTeam();
    }, []);

    const loadTeam = async () => {
        const { data, error } = await supabase
            .from("team_members")
            .select("*")
            .order("priority", { ascending: true });
        if (!error) {
            setTeamMembers(data);
        }
    };

    const handleMemberSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            let photoUrl = memberForm.photo_url;
            if (memberImageFile) {
                photoUrl = await uploadImage(memberImageFile, "team");
            }

            const payload = {
                ...memberForm,
                photo_url: photoUrl,
                priority: memberForm.priority && !isNaN(memberForm.priority) ? parseInt(memberForm.priority) : 999
            };

            console.log("Submitting Member:", { editingMemberId, payload });

            if (editingMemberId) {
                const { error } = await supabase
                    .from("team_members")
                    .update(payload)
                    .eq("id", editingMemberId);
                if (error) {
                    console.error("Update Error:", error);
                    throw error;
                }
            } else {
                const { error } = await supabase
                    .from("team_members")
                    .insert([payload]);
                if (error) throw error;
            }

            setMemberForm(emptyMember);
            setMemberImageFile(null);
            setEditingMemberId(null);
            await loadTeam();
        } catch (error) {
            alert(`Team save failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleMemberEdit = (member) => {
        setEditingMemberId(member.id);
        setMemberForm({
            name: member.name ?? "",
            post: member.post ?? "",
            category: member.category ?? "",
            email: member.email ?? "",
            photo_url: member.photo_url ?? "",
            priority: member.priority ?? ""
        });
        setMemberImageFile(null);
    };

    const handleMemberDelete = async (id) => {
        if (!confirm("Delete this team member?")) return;
        const { error } = await supabase
            .from("team_members")
            .delete()
            .eq("id", id);
        if (!error) {
            await loadTeam();
        }
    };

    return (
        <div className="space-y-10">
            <form
                onSubmit={handleMemberSubmit}
                className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 space-y-4 shadow-xl hover:shadow-2xl transition-all duration-500"
            >
                <h2 className="text-2xl font-semibold text-yellow-300">
                    {editingMemberId ? "Edit Member" : "Add Team Member"}
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <input
                        className="input"
                        placeholder="Name"
                        value={memberForm.name}
                        onChange={(e) =>
                            setMemberForm({ ...memberForm, name: e.target.value })
                        }
                        required
                    />
                    <input
                        className="input"
                        placeholder="Post / Role"
                        value={memberForm.post}
                        onChange={(e) =>
                            setMemberForm({ ...memberForm, post: e.target.value })
                        }
                        required
                    />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <select
                        className="input"
                        value={memberForm.category}
                        onChange={(e) =>
                            setMemberForm({ ...memberForm, category: e.target.value })
                        }
                        required
                    >
                        <option value="" className="text-gray-400 bg-gray-900">Select Category</option>
                        <option value="Faculty & E-Cell Head" className="text-white bg-gray-900">Faculty & E-Cell Head</option>
                        <option value="Event Head" className="text-white bg-gray-900">Event Head</option>
                        <option value="Event Coordinator" className="text-white bg-gray-900">Event Coordinator</option>
                        <option value="Corporate & Marketing Head" className="text-white bg-gray-900">Corporate & Marketing Head</option>
                        <option value="Corporate & Marketing Coordinator" className="text-white bg-gray-900">Corporate & Marketing Coordinator</option>
                        <option value="Media Head" className="text-white bg-gray-900">Media Head</option>
                        <option value="Media Coordinator" className="text-white bg-gray-900">Media Coordinator</option>
                        <option value="Student Body & Startup Monitoring Head" className="text-white bg-gray-900">Student Body & Startup Monitoring Head</option>
                        <option value="Student Body & Startup Monitoring Coordinators" className="text-white bg-gray-900">Student Body & Startup Monitoring Coordinators</option>
                        <option value="Web Development & Designing Head" className="text-white bg-gray-900">Web Development & Designing Head</option>
                        <option value="Web Designing & Development Coordinator" className="text-white bg-gray-900">Web Designing & Development Coordinator</option>
                        <option value="Research Analyst" className="text-white bg-gray-900">Research Analyst</option>
                        <option value="Research Coordinators" className="text-white bg-gray-900">Research Coordinators</option>
                        <option value="Volunteers" className="text-white bg-gray-900">Volunteers</option>
                        <option value="Mentors" className="text-white bg-gray-900">Mentors</option>
                    </select>
                    <input
                        className="input"
                        placeholder="Email or Social Link"
                        value={memberForm.email}
                        onChange={(e) =>
                            setMemberForm({ ...memberForm, email: e.target.value })
                        }
                    />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm text-white/60 ml-1">Photo</label>
                        <div className="flex gap-4 items-center">
                            <input
                                type="file"
                                accept="image/*"
                                className="input flex-1"
                                onChange={(e) => setMemberImageFile(e.target.files[0])}
                            />
                            {memberForm.photo_url && !memberImageFile && (
                                <img src={memberForm.photo_url} alt="Current" className="h-10 w-10 rounded-full object-cover" />
                            )}
                        </div>
                    </div>
                    <input
                        className="input"
                        placeholder="Priority (1-999)"
                        type="number"
                        value={memberForm.priority}
                        onChange={(e) =>
                            setMemberForm({ ...memberForm, priority: e.target.value })
                        }
                    />
                </div>
                <button
                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                    disabled={loading}
                >
                    {loading ? "Saving..." : editingMemberId ? "Update Member" : "Add Member"}
                </button>
                {editingMemberId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingMemberId(null);
                            setMemberForm(emptyMember);
                            setMemberImageFile(null);
                        }}
                        className="ml-4 text-white/70 hover:text-white"
                    >
                        Cancel Edit
                    </button>
                )}
            </form>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamMembers.map((member) => (
                    <div
                        key={member.id}
                        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:bg-white/10 transition-all"
                    >
                        <img
                            src={member.photo_url || `https://ui-avatars.com/api/?name=${member.name}`}
                            alt={member.name}
                            className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold truncate">{member.name}</h4>
                            <p className="text-xs text-white/60 truncate">{member.post}</p>
                            <p className="text-xs text-yellow-300/80 truncate">{member.category}</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <button
                                onClick={() => handleMemberEdit(member)}
                                className="text-yellow-300 hover:text-yellow-200 text-xs font-semibold"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleMemberDelete(member.id)}
                                className="text-red-400 hover:text-red-300 text-xs font-semibold"
                            >
                                Del
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminTeam;
