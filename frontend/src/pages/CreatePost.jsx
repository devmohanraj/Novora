import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useToast } from "../context/ToastContext";
import {
  ArrowLeft,
  Save,
  Sparkles,
  Image,
  Tag,
  AlignLeft,
  Heading,
} from "lucide-react";

const CreatePost = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [formLoading, setFormLoading] = useState(false);

  // static beautiful tags options for click-to-select
  const categoriesList = [
    "Technology",
    "Design",
    "Lifestyle",
    "Travel",
    "Wellness",
  ];

  // Toggle tag selection
  const handleTagToggle = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  useEffect(() => {
    if (!imageFile) {
      setImagePreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
    setImageFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Form validation
    if (!title.trim() || !content.trim()) {
      addToast("Please fill in both title and content fields", "warning");
      return;
    }

    if (title.length < 5) {
      addToast("Title must be at least 5 characters long", "warning");
      return;
    }

    setFormLoading(true);
    try {
      let imageUrl = "";

      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const uploadRes = await axios.post("/api/uploads", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        if (!uploadRes.data?.success) {
          addToast("Image upload failed. Please try again.", "error");
          setFormLoading(false);
          return;
        }

        imageUrl = uploadRes.data?.data?.url || uploadRes.data?.url || "";
      }

      const res = await axios.post("/api/posts", {
        title,
        content,
        image: imageUrl,
        tags: selectedTags,
      });

      if (res.data.success) {
        addToast("Blog post published successfully!", "success");
        navigate(`/post/${res.data.data._id}`);
      }
    } catch (error) {
      console.error("Failed to create post:", error);
      const msg =
        error.response?.data?.message ||
        "Failed to publish post. Please check inputs.";
      addToast(msg, "error");
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 page-fade-in">
      {/* Return button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Cancel
        </button>
      </div>

      {/* Main Creation Card Form */}
      <div className="bg-white border border-zinc-200/60 rounded-3xl p-6 sm:p-10 shadow-sm">
        {/* Title greeting banner */}
        <div className="border-b border-zinc-100 pb-6 mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight font-display">
              Create New Article
            </h2>
            <p className="text-zinc-400 text-sm mt-1">
              Draft and publish your next brilliant idea to the feed
            </p>
          </div>
          <Sparkles className="w-6 h-6 text-brand-500 hidden sm:block" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Inputs column (Title, Image, Categories) */}
            <div className="md:col-span-2 space-y-6">
              {/* Blog Title Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                  <Heading className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  Article Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="A captivating, search-friendly title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border border-zinc-200 rounded-2xl bg-zinc-50/50 p-4 focus:bg-white text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-semibold text-zinc-800"
                />
              </div>

              {/* Cover Image Upload Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                  <Image className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  Cover Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full border border-zinc-200 rounded-2xl bg-zinc-50/50 p-3 text-sm text-zinc-600 file:mr-4 file:rounded-xl file:border-0 file:bg-brand-600 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 transition-all"
                />
              </div>

              {/* Interactive Category Badges */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  Select Categories
                </label>
                <div className="flex flex-wrap gap-2">
                  {categoriesList.map((tag) => {
                    const isSelected = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleTagToggle(tag)}
                        className={`text-xs font-bold px-4 py-2 rounded-xl transition-all duration-200 ${
                          isSelected
                            ? "bg-brand-600 text-white shadow-md shadow-brand-100"
                            : "bg-zinc-100 hover:bg-zinc-200 text-zinc-600"
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Cover Preview column */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                Image Preview
              </label>
              <div className="border border-zinc-200/80 rounded-2xl aspect-[16/10] overflow-hidden bg-zinc-50/50 flex flex-col items-center justify-center p-4 relative text-center">
                {imagePreviewUrl ? (
                  <img
                    src={imagePreviewUrl}
                    alt="Cover preview"
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
                    onError={(e) => {
                      e.target.style.opacity = "0";
                      e.target.nextSibling.style.display = "block";
                    }}
                    onLoad={(e) => {
                      e.target.style.opacity = "1";
                      e.target.nextSibling.style.display = "none";
                    }}
                  />
                ) : null}
                <div className="text-zinc-400 flex flex-col items-center gap-2 select-none">
                  <Image className="w-6 h-6 stroke-[1.5]" />
                  <span className="text-[11px] font-semibold">
                    Live URL Preview Container
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Large Article Content text-area */}
          <div className="pt-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
              <AlignLeft className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              Article Content
            </label>
            <textarea
              required
              placeholder="Tell your story. Add paragraphs, structure your concepts... (Simple line breaks are fully formatted into spaced blocks when reading)"
              rows="12"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full border border-zinc-200 rounded-2xl bg-zinc-50/50 p-4 focus:bg-white text-sm sm:text-base placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-sans leading-relaxed text-zinc-700"
            />
          </div>

          {/* Submit publishing trigger */}
          <div className="pt-4 border-t border-zinc-100 flex justify-end">
            <button
              type="submit"
              disabled={formLoading}
              className="inline-flex items-center justify-center gap-2 py-3 px-6 text-sm font-semibold rounded-2xl text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-100 hover:shadow-brand-200 transition-all duration-300 disabled:opacity-75 disabled:pointer-events-none"
            >
              {formLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Save className="w-4.5 h-4.5" />
                  <span>Publish Article</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
