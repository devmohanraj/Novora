import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ArrowLeft, Save, ShieldAlert, Image, Tag, AlignLeft, Heading } from 'lucide-react';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);

  // Category tags static checklist
  const categoriesList = ['Technology', 'Design', 'Lifestyle', 'Travel', 'Wellness'];

  // Fetch pre-existing details of the post
  const fetchPostDetails = useCallback(async () => {
    try {
      const res = await axios.get(`/api/posts/${id}`);
      if (res.data.success) {
        const postData = res.data.data;
        
        // Ownership guardrail check
        if (postData.author._id !== user._id) {
          addToast('Access denied. You are not authorized to edit this post.', 'error');
          navigate(`/post/${id}`);
          return;
        }

        setTitle(postData.title);
        setContent(postData.content);
        setImage(postData.image || '');
        setSelectedTags(postData.tags || []);
      }
    } catch (error) {
      console.error('Failed to load post details:', error);
      addToast('Blog post not found.', 'error');
      navigate('/');
    } finally {
      setLoading(false);
    }
  }, [id, user._id, addToast, navigate]);

  useEffect(() => {
    fetchPostDetails();
  }, [fetchPostDetails]);

  // Toggle tag selections
  const handleTagToggle = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Field validations
    if (!title.trim() || !content.trim()) {
      addToast('Please fill in both title and content fields', 'warning');
      return;
    }

    if (title.length < 5) {
      addToast('Title must be at least 5 characters long', 'warning');
      return;
    }

    setFormLoading(true);
    try {
      const res = await axios.put(`/api/posts/${id}`, {
        title,
        content,
        image,
        tags: selectedTags,
      });

      if (res.data.success) {
        addToast('Blog post updated successfully! ✨', 'success');
        navigate(`/post/${id}`);
      }
    } catch (error) {
      console.error('Failed to update post:', error);
      const msg = error.response?.data?.message || 'Failed to update post.';
      addToast(msg, 'error');
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center bg-[#FAF9F6]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
          <p className="text-sm font-medium text-zinc-400">Loading editor details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 page-fade-in">
      {/* Return link */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Cancel
        </button>
      </div>

      {/* Main Edit Form Card */}
      <div className="bg-white border border-zinc-200/60 rounded-3xl p-6 sm:p-10 shadow-sm">
        
        {/* Title details */}
        <div className="border-b border-zinc-100 pb-6 mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight font-display">
              Edit Your Article
            </h2>
            <p className="text-zinc-400 text-sm mt-1">
              Revise, optimize, and save your article details immediately
            </p>
          </div>
          <ShieldAlert className="w-6 h-6 text-amber-500 hidden sm:block animate-pulse" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Input fields */}
            <div className="md:col-span-2 space-y-6">
              {/* Blog Title */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                  <Heading className="w-3.5 h-3.5 text-zinc-400" />
                  Article Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border border-zinc-200 rounded-2xl bg-zinc-50/50 p-4 focus:bg-white text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-semibold text-zinc-800"
                />
              </div>

              {/* Cover Image URL */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                  <Image className="w-3.5 h-3.5 text-zinc-400" />
                  Cover Image URL
                </label>
                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full border border-zinc-200 rounded-2xl bg-zinc-50/50 p-4 focus:bg-white text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 transition-all text-zinc-800"
                />
              </div>

              {/* Category tags selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-zinc-400" />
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
                            ? 'bg-brand-600 text-white shadow-md shadow-brand-100'
                            : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-600'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Image URL preview */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                Image Preview
              </label>
              <div className="border border-zinc-200/80 rounded-2xl aspect-[16/10] overflow-hidden bg-zinc-50/50 flex flex-col items-center justify-center p-4 relative text-center">
                {image ? (
                  <img
                    src={image}
                    alt="Cover preview"
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
                    onError={(e) => {
                      e.target.style.opacity = '0';
                      e.target.nextSibling.style.display = 'block';
                    }}
                    onLoad={(e) => {
                      e.target.style.opacity = '1';
                      e.target.nextSibling.style.display = 'none';
                    }}
                  />
                ) : null}
                <div className="text-zinc-400 flex flex-col items-center gap-2 select-none">
                  <Image className="w-6 h-6 stroke-[1.5]" />
                  <span className="text-[11px] font-semibold">Live URL Preview Container</span>
                </div>
              </div>
            </div>
          </div>

          {/* Post Content body area */}
          <div className="pt-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
              <AlignLeft className="w-3.5 h-3.5 text-zinc-400" />
              Article Content
            </label>
            <textarea
              required
              rows="12"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full border border-zinc-200 rounded-2xl bg-zinc-50/50 p-4 focus:bg-white text-sm sm:text-base placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-sans leading-relaxed text-zinc-700"
            />
          </div>

          {/* Submit updates trigger */}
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
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPost;
