import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useAuth } from "../../context/AuthProvider";

const slugify = (value = "") =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

const emptyBlog = {
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    cover_image: "",
    tags: ""
};

const AdminBlogs = ({ uploadImage }) => {
    const { profile } = useAuth();
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [blogForm, setBlogForm] = useState(emptyBlog);
    const [blogImageFile, setBlogImageFile] = useState(null);
    const [editingBlogId, setEditingBlogId] = useState(null);

    useEffect(() => {
        loadBlogs();
    }, []);

    const loadBlogs = async () => {
        const { data, error } = await supabase
            .from("blogs")
            .select("*")
            .order("published_at", { ascending: false });
        if (!error) {
            setBlogs(data);
        }
    };

    const handleBlogSubmit = async (e) => {
        e.preventDefault();
        console.log("handleBlogSubmit started");

        // Fix: Ensure we have a valid author_id
        if (!profile?.id) {
            console.error("Profile ID missing", profile);
            alert("Unable to publish: User profile not loaded. Please try again.");
            return;
        }

        setLoading(true);
        try {
            console.log("Uploading image if present...");
            let imageUrl = blogForm.cover_image;
            if (blogImageFile) {
                console.log("Uploading file:", blogImageFile.name);
                imageUrl = await uploadImage(blogImageFile, "blogs");
                console.log("Image uploaded, URL:", imageUrl);
            }

            const payload = {
                ...blogForm,
                cover_image: imageUrl,
                slug: blogForm.slug || slugify(blogForm.title),
                published_at: new Date().toISOString(),
                author_id: profile.id,
                tags: Array.isArray(blogForm.tags)
                    ? blogForm.tags
                    : (blogForm.tags || "")
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean)
            };

            console.log("Submitting Blog Payload:", payload);

            if (editingBlogId) {
                console.log("Updating existing blog:", editingBlogId);
                const { error } = await supabase
                    .from("blogs")
                    .update(payload)
                    .eq("id", editingBlogId);
                if (error) {
                    console.error("Blog Update Error:", error);
                    throw error;
                }
            } else {
                console.log("Inserting new blog");
                const { error } = await supabase.from("blogs").insert([payload]);
                if (error) {
                    console.error("Blog Insert Error:", error);
                    throw error;
                }
            }

            console.log("Blog saved successfully");
            setBlogForm(emptyBlog);
            setBlogImageFile(null);
            setEditingBlogId(null);
            await loadBlogs();
            alert("Blog published successfully!");
        } catch (error) {
            console.error("Catch block error:", error);
            alert(`Blog save failed: ${error.message}`);
        } finally {
            console.log("Setting loading to false");
            setLoading(false);
        }
    };

    const handleBlogEdit = (blog) => {
        setEditingBlogId(blog.id);
        setBlogForm({
            title: blog.title ?? "",
            slug: blog.slug ?? "",
            excerpt: blog.excerpt ?? "",
            content: blog.content ?? "",
            cover_image: blog.cover_image ?? "",
            tags: blog.tags ?? ""
        });
        setBlogImageFile(null);
    };

    const handleBlogDelete = async (id) => {
        if (!confirm("Delete this blog?")) return;
        const { error } = await supabase.from("blogs").delete().eq("id", id);
        if (!error) {
            await loadBlogs();
        }
    };

    return (
        <div className="space-y-10">
            <form
                onSubmit={handleBlogSubmit}
                className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 space-y-4 shadow-xl hover:shadow-2xl transition-all duration-500"
            >
                <h2 className="text-2xl font-semibold text-yellow-300">
                    {editingBlogId ? "Edit blog" : "Create Blog Post"}
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <input
                        className="input"
                        placeholder="Title"
                        value={blogForm.title}
                        onChange={(e) =>
                            setBlogForm({ ...blogForm, title: e.target.value })
                        }
                        required
                    />
                    <input
                        className="input"
                        placeholder="Slug (optional)"
                        value={blogForm.slug}
                        onChange={(e) =>
                            setBlogForm({ ...blogForm, slug: e.target.value })
                        }
                    />
                </div>
                <textarea
                    className="input min-h-[100px]"
                    placeholder="Excerpt"
                    value={blogForm.excerpt}
                    onChange={(e) =>
                        setBlogForm({ ...blogForm, excerpt: e.target.value })
                    }
                />
                <textarea
                    className="input min-h-[200px]"
                    placeholder="Content (Markdown supported)"
                    value={blogForm.content}
                    onChange={(e) =>
                        setBlogForm({ ...blogForm, content: e.target.value })
                    }
                    required
                />
                <div className="space-y-2">
                    <label className="text-sm text-white/60 ml-1">Cover Image</label>
                    <div className="flex gap-4 items-center">
                        <input
                            type="file"
                            accept="image/*"
                            className="input flex-1"
                            onChange={(e) => setBlogImageFile(e.target.files[0])}
                        />
                        {blogForm.cover_image && !blogImageFile && (
                            <img src={blogForm.cover_image} alt="Current" className="h-10 w-10 rounded object-cover" />
                        )}
                    </div>
                </div>
                <button
                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                    disabled={loading}
                >
                    {loading ? "Saving..." : editingBlogId ? "Update blog" : "Publish blog"}
                </button>
                {editingBlogId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingBlogId(null);
                            setBlogForm(emptyBlog);
                            setBlogImageFile(null);
                        }}
                        className="ml-4 text-white/70 hover:text-white"
                    >
                        Cancel Edit
                    </button>
                )}
            </form>

            <div className="grid md:grid-cols-2 gap-6">
                {blogs.map((blog) => (
                    <div
                        key={blog.id}
                        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all"
                    >
                        <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
                        <p className="text-sm text-white/60 mb-4 line-clamp-2">
                            {blog.excerpt}
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => handleBlogEdit(blog)}
                                className="text-yellow-300 hover:text-yellow-200 text-sm font-semibold"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleBlogDelete(blog.id)}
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

export default AdminBlogs;
