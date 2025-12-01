import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

const AdminGallery = ({ uploadImage }) => {
    const [gallery, setGallery] = useState([]);
    const [loading, setLoading] = useState(false);
    const [galleryForm, setGalleryForm] = useState({
        title: "",
        category: "One Week International Workshop",
        image_url: ""
    });
    const [galleryImageFile, setGalleryImageFile] = useState(null);

    useEffect(() => {
        loadGallery();
    }, []);

    const loadGallery = async () => {
        const { data, error } = await supabase
            .from("gallery_images")
            .select("*")
            .order("created_at", { ascending: false });
        if (!error) {
            setGallery(data);
        }
    };

    const handleGallerySubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            let imageUrl = galleryForm.image_url;
            if (galleryImageFile) {
                imageUrl = await uploadImage(galleryImageFile, "gallery");
            }

            const payload = { ...galleryForm, image_url: imageUrl };
            console.log("Submitting Gallery Image:", payload);

            const { error } = await supabase
                .from("gallery_images")
                .insert([payload]);
            if (error) {
                console.error("Gallery Insert Error:", error);
                throw error;
            }

            setGalleryForm({ title: "", category: "One Week International Workshop", image_url: "" });
            setGalleryImageFile(null);
            await loadGallery();
        } catch (error) {
            alert(`Gallery save failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleGalleryDelete = async (id) => {
        if (!confirm("Delete this image?")) return;
        const { error } = await supabase
            .from("gallery_images")
            .delete()
            .eq("id", id);
        if (!error) {
            await loadGallery();
        }
    };

    return (
        <div className="space-y-10">
            <form
                onSubmit={handleGallerySubmit}
                className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 space-y-4 shadow-xl hover:shadow-2xl transition-all duration-500"
            >
                <h2 className="text-2xl font-semibold text-yellow-300">
                    Add Gallery Image
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <input
                        className="input"
                        placeholder="Image Title"
                        value={galleryForm.title}
                        onChange={(e) =>
                            setGalleryForm({ ...galleryForm, title: e.target.value })
                        }
                        required
                    />
                    <select
                        className="input"
                        value={galleryForm.category}
                        onChange={(e) =>
                            setGalleryForm({ ...galleryForm, category: e.target.value })
                        }
                    >
                        <option value="One Week International Workshop" className="text-white bg-gray-900">One Week International Workshop</option>
                        <option value="Startup Spotlight" className="text-white bg-gray-900">Startup Spotlight</option>
                        <option value="E-Chaupal" className="text-white bg-gray-900">E-Chaupal</option>
                        <option value="Others" className="text-white bg-gray-900">Others</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-sm text-white/60 ml-1">Image</label>
                    <div className="flex gap-4 items-center">
                        <input
                            type="file"
                            accept="image/*"
                            className="input flex-1"
                            onChange={(e) => setGalleryImageFile(e.target.files[0])}
                            required={!galleryForm.image_url}
                        />
                    </div>
                </div>
                <button
                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                    disabled={loading}
                >
                    {loading ? "Adding..." : "Add Image"}
                </button>
            </form>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {gallery.map((img) => (
                    <div
                        key={img.id}
                        className="group relative aspect-square rounded-xl overflow-hidden border border-white/10"
                    >
                        <img
                            src={img.image_url}
                            alt={img.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                            <p className="font-bold text-sm mb-1">{img.title}</p>
                            <p className="text-xs text-yellow-300 mb-3">{img.category}</p>
                            <button
                                onClick={() => handleGalleryDelete(img.id)}
                                className="bg-red-500/80 hover:bg-red-500 text-white text-xs px-3 py-1.5 rounded-lg"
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

export default AdminGallery;
