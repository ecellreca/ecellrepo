import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

const emptyEvent = {
    title: "",
    subtitle: "",
    description: "",
    location: "",
    date: "",
    cover_image: "",
    registration_deadline: ""
};

const AdminEvents = ({ uploadImage }) => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [eventForm, setEventForm] = useState(emptyEvent);
    const [eventImageFile, setEventImageFile] = useState(null);
    const [editingEventId, setEditingEventId] = useState(null);

    useEffect(() => {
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

    const handleEventSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            let imageUrl = eventForm.cover_image;
            if (eventImageFile) {
                imageUrl = await uploadImage(eventImageFile, "events");
            }

            const payload = {
                ...eventForm,
                cover_image: imageUrl
            };

            if (editingEventId) {
                const { error } = await supabase
                    .from("events")
                    .update(payload)
                    .eq("id", editingEventId);
                if (error) throw error;
            } else {
                const { error } = await supabase.from("events").insert([payload]);
                if (error) throw error;
            }

            setEventForm(emptyEvent);
            setEventImageFile(null);
            setEditingEventId(null);
            await loadEvents();
        } catch (error) {
            alert(`Event save failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleEventEdit = (event) => {
        setEditingEventId(event.id);
        setEventForm({
            title: event.title ?? "",
            subtitle: event.subtitle ?? "",
            description: event.description ?? "",
            location: event.location ?? "",
            date: event.date ?? "",
            cover_image: event.cover_image ?? "",
            registration_deadline: event.registration_deadline ?? ""
        });
        setEventImageFile(null);
    };

    const handleEventDelete = async (id) => {
        if (!confirm("Delete this event?")) return;
        const { error } = await supabase.from("events").delete().eq("id", id);
        if (!error) {
            await loadEvents();
        }
    };

    return (
        <div className="space-y-10">
            <form
                onSubmit={handleEventSubmit}
                className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 space-y-4 shadow-xl hover:shadow-2xl transition-all duration-500"
            >
                <h2 className="text-2xl font-semibold text-yellow-300">
                    {editingEventId ? "Edit Event" : "Create Event"}
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <input
                        className="input"
                        placeholder="Event Title"
                        value={eventForm.title}
                        onChange={(e) =>
                            setEventForm({ ...eventForm, title: e.target.value })
                        }
                        required
                    />
                    <input
                        className="input"
                        placeholder="Subtitle"
                        value={eventForm.subtitle}
                        onChange={(e) =>
                            setEventForm({ ...eventForm, subtitle: e.target.value })
                        }
                    />
                </div>
                <textarea
                    className="input min-h-[100px]"
                    placeholder="Description"
                    value={eventForm.description}
                    onChange={(e) =>
                        setEventForm({ ...eventForm, description: e.target.value })
                    }
                />
                <div className="grid md:grid-cols-2 gap-4">
                    <input
                        className="input"
                        placeholder="Location"
                        value={eventForm.location}
                        onChange={(e) =>
                            setEventForm({ ...eventForm, location: e.target.value })
                        }
                    />
                    <div className="space-y-2">
                        <label className="text-sm text-white/60 ml-1">Cover Image</label>
                        <div className="flex gap-4 items-center">
                            <input
                                type="file"
                                accept="image/*"
                                className="input flex-1"
                                onChange={(e) => setEventImageFile(e.target.files[0])}
                            />
                            {eventForm.cover_image && !eventImageFile && (
                                <img src={eventForm.cover_image} alt="Current" className="h-10 w-10 rounded object-cover" />
                            )}
                        </div>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-xs text-white/60 ml-1 mb-1 block">Event Date</label>
                        <input
                            type="datetime-local"
                            className="input w-full"
                            value={eventForm.date ? new Date(eventForm.date).toISOString().slice(0, 16) : ""}
                            onChange={(e) =>
                                setEventForm({ ...eventForm, date: new Date(e.target.value).toISOString() })
                            }
                        />
                    </div>
                    <div>
                        <label className="text-xs text-white/60 ml-1 mb-1 block">Registration Deadline</label>
                        <input
                            type="datetime-local"
                            className="input w-full"
                            value={eventForm.registration_deadline ? new Date(eventForm.registration_deadline).toISOString().slice(0, 16) : ""}
                            onChange={(e) =>
                                setEventForm({ ...eventForm, registration_deadline: new Date(e.target.value).toISOString() })
                            }
                        />
                    </div>
                </div>
                <button
                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                    disabled={loading}
                >
                    {loading ? "Saving..." : editingEventId ? "Update Event" : "Publish Event"}
                </button>
                {editingEventId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingEventId(null);
                            setEventForm(emptyEvent);
                            setEventImageFile(null);
                        }}
                        className="ml-4 text-white/70 hover:text-white"
                    >
                        Cancel Edit
                    </button>
                )}
            </form>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                    <div
                        key={event.id}
                        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-bold">{event.title}</h3>
                            <span className="text-xs bg-yellow-400/20 text-yellow-300 px-2 py-1 rounded">
                                {event.date ? new Date(event.date).toLocaleDateString() : "TBA"}
                            </span>
                        </div>
                        <p className="text-sm text-white/60 mb-4 line-clamp-2">
                            {event.description}
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => handleEventEdit(event)}
                                className="text-yellow-300 hover:text-yellow-200 text-sm font-semibold"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleEventDelete(event.id)}
                                className="text-red-400 hover:text-red-300 text-sm font-semibold"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminEvents;
