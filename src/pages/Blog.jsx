

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import LoadingScreen from "../components/LoadingScreen";

const fallbackBlogs = [
  {
    id: "placeholder-1",
    title: "Why Campus Startups Matter",
    slug: "why-campus-startups-matter",
    excerpt:
      "Inside our incubation journey and how we help students convert ideas into sustainable products.",
    tags: ["incubation", "students"],
    cover_image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=800&q=80",
    published_at: new Date().toISOString()
  }
];

const Blog = () => {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const { data, error } = await supabase
          .from("blogs")
          .select("*")
          .order("published_at", { ascending: false });

        if (error) throw error;

        setArticles(data ?? []);
      } catch (error) {
        console.warn("Failed to load blogs from Supabase, using fallback:", error);
        setArticles(fallbackBlogs);
      } finally {
        setLoading(false);
      }
    };

    loadBlogs();
  }, []);

  const tagList = useMemo(() => {
    const tags = new Set();
    articles.forEach((article) => {
      (article.tags || []).forEach((tag) => tags.add(tag));
    });
    return ["all", ...Array.from(tags)];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title?.toLowerCase().includes(search.toLowerCase()) ||
        article.excerpt?.toLowerCase().includes(search.toLowerCase());

      const matchesTag =
        tagFilter === "all" || (article.tags || []).includes(tagFilter);

      return matchesSearch && matchesTag;
    });
  }, [articles, search, tagFilter]);

  return (
    <LoadingScreen>
      <section className="px-4 py-20 text-white max-w-7xl mx-auto relative">

        {/* HEADER */}
        <div className="text-center mb-10 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 md:p-12 shadow-2xl">
          <p className="uppercase tracking-[0.3em] text-yellow-400 text-sm mb-4 opacity-80">
            Insights & Stories
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-xl">
            E-Cell Blog & Knowledge Hub
          </h1>

          <p className="mt-6 text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            Learn from founders, mentors, and student leaders powering the
            entrepreneurial ecosystem at our campus.
          </p>
        </div>

        {/* SEARCH + TAGS */}
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12">

          <input
            type="search"
            placeholder="Search articles..."
            className="
              flex-1 bg-white/10 border border-white/20
              rounded-2xl px-5 py-3 text-white
              placeholder:text-gray-400
              backdrop-blur-xl transition
              focus:outline-none focus:border-yellow-400 shadow-lg
            "
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* TAG FILTERS */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {tagList.map((tag) => (
              <button
                key={tag}
                onClick={() => setTagFilter(tag)}
                className={`
                  px-4 py-2 rounded-full text-sm transition shadow-md backdrop-blur-lg
                  ${
                    tagFilter === tag
                      ? "bg-yellow-400 text-black border border-yellow-300 shadow-yellow-400/40"
                      : "bg-white/5 border border-white/10 text-white/80 hover:border-yellow-400 hover:text-yellow-300"
                  }
                `}
              >
                {tag === "all" ? "All" : `#${tag}`}
              </button>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        {loading ? (
          <div className="mt-20 text-center text-lg text-white/70">
            Loading stories...
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="mt-20 text-center text-white/80">
            No articles match your search yet.
          </div>
        ) : (
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 mt-12">
            {filteredArticles.map((article) => (
              <Link
                to={`/blog/${article.slug}`}
                key={article.id}
                className="
                  group rounded-3xl bg-white/10 backdrop-blur-xl 
                  border border-white/20 overflow-hidden transition-all duration-300 
                  hover:-translate-y-3 hover:border-yellow-400/60 
                  hover:shadow-[0_0_25px_rgba(255,255,0,0.4)]
                "
              >
                {/* Cover Image */}
                {article.cover_image && (
                  <div
                    className="h-52 bg-cover bg-center transition group-hover:scale-105"
                    style={{ backgroundImage: `url(${article.cover_image})` }}
                  />
                )}

                {/* Content */}
                <div className="p-6 flex flex-col gap-4">
                  {/* Tags */}
                  <div className="flex gap-2 flex-wrap">
                    {(article.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs bg-yellow-400/10 border border-yellow-400/40 text-yellow-200"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-yellow-400">
                      {article.published_at
                        ? new Date(article.published_at).toLocaleDateString()
                        : "Draft"}
                    </p>

                    <h3 className="text-2xl font-semibold mt-2 group-hover:text-yellow-300 transition">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-white/70 text-sm h-16 overflow-hidden leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <span className="text-yellow-300 text-sm font-semibold group-hover:underline">
                    Read more →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </LoadingScreen>
  );
};

export default Blog;
