import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

const AdminRegistrations = () => {
    const [registrations, setRegistrations] = useState([]);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadRegistrations();
        loadEvents();
    }, []);

    const loadEvents = async () => {
        const { data, error } = await supabase
            .from("events")
            .select("*")
            .order("date", { ascending: true });
        if (!error) {
            setEvents(data);
        }
    };

    const loadRegistrations = async () => {
        const { data, error } = await supabase
            .from("event_registrations")
            .select("*, events(*)")
            .order("created_at", { ascending: false });
        if (!error) {
            setRegistrations(data);
        }
    };

    const handleConfirmRegistration = async (id) => {
        setLoading(true);
        try {
            const { error } = await supabase
                .from("event_registrations")
                .update({ status: "confirmed" })
                .eq("id", id);

            if (error) throw error;

            // Optimistic update or reload
            await loadRegistrations();
        } catch (error) {
            alert(`Failed to confirm registration: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteRegistration = async (id) => {
        if (!confirm("Delete this registration?")) return;
        setLoading(true);
        try {
            const { error } = await supabase
                .from("event_registrations")
                .delete()
                .eq("id", id);

            if (error) throw error;

            await loadRegistrations();
        } catch (error) {
            alert(`Failed to delete registration: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-10">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-xl">
                <h2 className="text-2xl font-semibold text-yellow-300 mb-6">
                    Event Registrations ({registrations.length})
                </h2>
                {registrations.length === 0 ? (
                    <p className="text-white/60">No registrations found.</p>
                ) : (
                    <div className="space-y-8">
                        {/* Group registrations by event */}
                        {events.map((event) => {
                            const eventRegistrations = registrations.filter(
                                (reg) => reg.event_id === event.id
                            );
                            if (eventRegistrations.length === 0) return null;

                            return (
                                <div
                                    key={event.id}
                                    className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-2xl p-6"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-yellow-300">{event.title}</h3>
                                            <p className="text-sm text-white/60">
                                                {event.date
                                                    ? new Date(event.date).toLocaleDateString()
                                                    : "Date TBA"}
                                            </p>
                                        </div>
                                        <span className="bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded-lg text-sm font-semibold">
                                            {eventRegistrations.length} registration{eventRegistrations.length !== 1 ? "s" : ""}
                                        </span>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="border-b border-white/20">
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Name</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Email</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Phone</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Branch</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Year</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Status</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Registered</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {eventRegistrations.map((reg) => (
                                                    <tr
                                                        key={reg.id}
                                                        className="border-b border-white/5 hover:bg-white/5 transition-all"
                                                    >
                                                        <td className="py-3 text-white text-sm">{reg.full_name || "N/A"}</td>
                                                        <td className="py-3 text-white/80 text-sm">{reg.email || "N/A"}</td>
                                                        <td className="py-3 text-white/70 text-sm">{reg.phone || "N/A"}</td>
                                                        <td className="py-3 text-white/70 text-sm">{reg.branch || "N/A"}</td>
                                                        <td className="py-3 text-white/70 text-sm">{reg.year || "N/A"}</td>
                                                        <td className="py-3">
                                                            <span
                                                                className={`px-2 py-1 rounded text-xs font-semibold ${reg.status === "confirmed"
                                                                    ? "bg-green-500/20 text-green-300"
                                                                    : reg.status === "pending"
                                                                        ? "bg-yellow-400/20 text-yellow-300"
                                                                        : "bg-white/10 text-white/70"
                                                                    }`}
                                                            >
                                                                {reg.status?.toUpperCase() || "PENDING"}
                                                            </span>
                                                        </td>
                                                        <td className="py-3 text-white/60 text-xs">
                                                            {reg.created_at
                                                                ? new Date(reg.created_at).toLocaleDateString()
                                                                : "N/A"}
                                                        </td>
                                                        <td className="py-3">
                                                            <div className="flex gap-2">
                                                                {reg.status !== "confirmed" && (
                                                                    <button
                                                                        onClick={() => handleConfirmRegistration(reg.id)}
                                                                        className="bg-green-500/20 hover:bg-green-500/30 text-green-300 text-xs px-3 py-1 rounded-lg font-semibold transition-all"
                                                                        title="Confirm Registration"
                                                                        disabled={loading}
                                                                    >
                                                                        Confirm
                                                                    </button>
                                                                )}
                                                                <button
                                                                    onClick={() => handleDeleteRegistration(reg.id)}
                                                                    className="bg-red-500/20 hover:bg-red-500/30 text-red-300 text-xs px-3 py-1 rounded-lg font-semibold transition-all"
                                                                    title="Delete Registration"
                                                                    disabled={loading}
                                                                >
                                                                    Delete
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            );
                        })}
                        {/* Show registrations with missing events */}
                        {(() => {
                            const eventIds = new Set(events.map(e => e.id));
                            const orphanedRegistrations = registrations.filter(
                                (reg) => !eventIds.has(reg.event_id)
                            );
                            if (orphanedRegistrations.length === 0) return null;

                            return (
                                <div className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-yellow-300">Orphaned Registrations</h3>
                                            <p className="text-sm text-white/60">
                                                Registrations for events that no longer exist
                                            </p>
                                        </div>
                                        <span className="bg-red-400/20 text-red-300 px-3 py-1 rounded-lg text-sm font-semibold">
                                            {orphanedRegistrations.length} registration{orphanedRegistrations.length !== 1 ? "s" : ""}
                                        </span>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="border-b border-white/20">
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Name</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Email</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Phone</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Status</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Registered</th>
                                                    <th className="pb-2 text-yellow-300/80 font-semibold text-sm">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {orphanedRegistrations.map((reg) => (
                                                    <tr
                                                        key={reg.id}
                                                        className="border-b border-white/5 hover:bg-white/5 transition-all"
                                                    >
                                                        <td className="py-3 text-white text-sm">{reg.full_name || "N/A"}</td>
                                                        <td className="py-3 text-white/80 text-sm">{reg.email || "N/A"}</td>
                                                        <td className="py-3 text-white/70 text-sm">{reg.phone || "N/A"}</td>
                                                        <td className="py-3">
                                                            <span
                                                                className={`px-2 py-1 rounded text-xs font-semibold ${reg.status === "confirmed"
                                                                    ? "bg-green-500/20 text-green-300"
                                                                    : reg.status === "pending"
                                                                        ? "bg-yellow-400/20 text-yellow-300"
                                                                        : "bg-white/10 text-white/70"
                                                                    }`}
                                                            >
                                                                {reg.status?.toUpperCase() || "PENDING"}
                                                            </span>
                                                        </td>
                                                        <td className="py-3 text-white/60 text-xs">
                                                            {reg.created_at
                                                                ? new Date(reg.created_at).toLocaleDateString()
                                                                : "N/A"}
                                                        </td>
                                                        <td className="py-3">
                                                            <button
                                                                onClick={() => handleDeleteRegistration(reg.id)}
                                                                className="bg-red-500/20 hover:bg-red-500/30 text-red-300 text-xs px-3 py-1 rounded-lg font-semibold transition-all"
                                                                title="Delete Registration"
                                                                disabled={loading}
                                                            >
                                                                Delete
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            );
                        })()}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminRegistrations;
