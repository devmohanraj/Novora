import React, { useState, useEffect, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import {
  Calendar,
  User,
  ArrowLeft,
  Edit3,
  Trash2,
  Send,
  MessageSquare,
  ShieldAlert,
} from "lucide-react";

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user, isAuthenticated } = useAuth();
  const { addToast } = useToast();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch full details of the post
  const fetchPostDetails = useCallback(async () => {
    try {
      const res = await axios.get(`/api/posts/${id}`);
      if (res.data.success) {
        setPost(res.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch post details:", error);
      addToast("Blog post not found.", "error");
      navigate("/");
    }
  }, [id, addToast, navigate]);

  // Fetch comments relating to this post
  const fetchComments = useCallback(async () => {
    try {
      const res = await axios.get(`/api/posts/${id}/comments`);
      if (res.data.success) {
        setComments(res.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch comments:", error);
    }
  }, [id]);

  // Unified loader on mount
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const init = async () => {
      setLoading(true);
      await Promise.all([fetchPostDetails(), fetchComments()]);
      setLoading(false);
    };
    init();
  }, [id, fetchPostDetails, fetchComments]);

  // Add a new comment
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setCommentLoading(true);
    try {
      const res = await axios.post(`/api/posts/${id}/comments`, {
        text: newComment,
      });
      if (res.data.success) {
        // Prepend comment so it appears at top of lists
        setComments((prev) => [res.data.data, ...prev]);
        setNewComment("");
        addToast("Comment added successfully!", "success");
      }
    } catch (error) {
      console.error("Could not submit comment:", error);
      addToast("Failed to add comment. Please try again.", "error");
    } finally {
      setCommentLoading(false);
    }
  };

  // Delete comment handler (accessible to comment owner or post author)
  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Are you sure you want to delete this comment?"))
      return;

    try {
      const res = await axios.delete(`/api/comments/${commentId}`);
      if (res.data.success) {
        setComments((prev) => prev.filter((c) => c._id !== commentId));
        addToast("Comment deleted successfully.", "info");
      }
    } catch (error) {
      console.error("Failed to delete comment:", error);
      addToast("Failed to delete comment.", "error");
    }
  };

  // Delete full blog post handler (restricted to author)
  const handleDeletePost = async () => {
    if (
      !window.confirm(
        "WARNING: Are you sure you want to delete this blog post? This action will permanently remove all associated comments as well.",
      )
    ) {
      return;
    }

    setDeleteLoading(true);
    try {
      const res = await axios.delete(`/api/posts/${id}`);
      if (res.data.success) {
        addToast("Blog post deleted successfully.", "success");
        navigate("/");
      }
    } catch (error) {
      console.error("Failed to delete post:", error);
      addToast("Failed to delete post. Access denied.", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center bg-[#FAF9F6]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
          <p className="text-sm font-medium text-zinc-400">
            Loading article...
          </p>
        </div>
      </div>
    );
  }

  if (!post) return null;

  const isAuthor =
    isAuthenticated && user && post.author && user._id === post.author._id;
  const formattedDate = new Date(post.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  // Dynamic gradients for fallback covers
  const fallbackGradients = [
    "from-violet-500 to-indigo-600",
    "from-indigo-500 to-blue-600",
    "from-rose-500 to-orange-500",
    "from-emerald-500 to-teal-600",
  ];
  const gradientIdx = post._id
    ? post._id.charCodeAt(post._id.length - 1) % fallbackGradients.length
    : 0;
  const selectedGradient = fallbackGradients[gradientIdx];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 page-fade-in">
      {/* Return & Toolbar Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Feed
        </Link>

        {/* Author Administrative Controls */}
        {isAuthor && (
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Link
              to={`/edit/${post._id}`}
              className="flex-1 sm:flex-initial text-center inline-flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 px-4 py-2.5 rounded-xl transition-all shadow-sm"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Post
            </Link>
            <button
              onClick={handleDeletePost}
              disabled={deleteLoading}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-rose-50 hover:bg-rose-100 text-rose-600 px-4 py-2.5 rounded-xl transition-all shadow-sm border border-rose-100 disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {deleteLoading ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
      </div>

      {/* Main Blog Article container */}
      <article className="bg-white border border-zinc-200/60 rounded-3xl overflow-hidden shadow-sm">
        {/* Cover Image banner */}
        <div className="w-full aspect-[21/9] bg-zinc-100 relative">
          {post.image ? (
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
          ) : null}
          <div
            className={`w-full h-full bg-gradient-to-tr ${selectedGradient} flex items-center justify-center p-8 text-center relative ${
              post.image ? "hidden" : "flex"
            }`}
          >
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <Edit3 className="w-12 h-12 text-white/40" />
          </div>
        </div>

        {/* Content Body area */}
        <div className="p-6 sm:p-10 md:p-12 space-y-8">
          {/* Metadata info */}
          <div className="space-y-4">
            {/* Tags list */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-bold tracking-wider uppercase bg-brand-50 text-brand-600 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Article Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 leading-tight font-display">
              {post.title}
            </h1>

            {/* Author Credit Row */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-zinc-500 border-b border-zinc-100 pb-5">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs select-none">
                  {post.author?.name ? post.author.name[0].toUpperCase() : "A"}
                </span>
                <span className="text-zinc-800">
                  {post.author?.name || "Anonymous"}
                </span>
              </div>
              <span className="w-1 h-1 bg-zinc-200 rounded-full"></span>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                <span>Published on {formattedDate}</span>
              </div>
            </div>
          </div>

          {/* Reading text paragraph splitter */}
          <div className="prose max-w-none text-zinc-800 text-base md:text-lg leading-relaxed space-y-6">
            {post.content.split("\n").map((paragraph, index) => {
              const trimmed = paragraph.trim();
              if (!trimmed) return null;

              // Standard styling output for spacing
              return (
                <p key={index} className="text-zinc-700">
                  {trimmed}
                </p>
              );
            })}
          </div>
        </div>
      </article>

      {/* Interactive Comments Thread */}
      <section className="space-y-6 pt-6 border-t border-zinc-200">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-zinc-500" />
          <h2 className="text-xl font-bold text-zinc-900 font-display">
            Discussion ({comments.length})
          </h2>
        </div>

        {/* Add comment Form */}
        <div className="bg-white border border-zinc-200/60 rounded-3xl p-6 shadow-sm">
          {isAuthenticated ? (
            <form onSubmit={handleAddComment} className="space-y-4">
              <textarea
                placeholder="What are your thoughts on this article? Share details..."
                rows="3"
                required
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                maxLength="500"
                className="w-full border border-zinc-200 rounded-2xl bg-zinc-50/50 p-4 focus:bg-white text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 transition-all resize-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={commentLoading || !newComment.trim()}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-brand-100 disabled:opacity-50 disabled:pointer-events-none transition-all duration-300"
                >
                  {commentLoading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Post Comment</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-4 space-y-3">
              <p className="text-zinc-500 text-sm font-medium">
                Want to join the discussion? Sign in to post a comment.
              </p>
              <Link
                to="/login"
                className="inline-block text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 px-5 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                Sign In to Account
              </Link>
            </div>
          )}
        </div>

        {/* Comments Feed List */}
        <div className="space-y-4">
          {comments.length > 0 ? (
            comments.map((comment) => {
              // Deletion eligibility: Comment author OR Post owner
              const canDeleteComment =
                isAuthenticated &&
                user &&
                (comment.user?._id === user._id ||
                  post.author?._id === user._id);

              const commentDate = new Date(
                comment.createdAt,
              ).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              });

              return (
                <div
                  key={comment._id}
                  className="bg-white border border-zinc-200/50 p-5 rounded-2xl shadow-sm flex items-start justify-between gap-4 hover:border-zinc-300 transition-all duration-200 page-fade-in"
                >
                  <div className="space-y-2 flex-grow">
                    {/* User identifier meta */}
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-zinc-100 text-zinc-600 flex items-center justify-center font-bold text-[10px] select-none uppercase">
                        {comment.user?.name ? comment.user.name[0] : "?"}
                      </span>
                      <span className="text-xs font-bold text-zinc-800">
                        {comment.user?.name || "Deleted User"}
                      </span>
                      {comment.user?._id === post.author?._id && (
                        <span className="text-[9px] font-bold uppercase bg-brand-50 text-brand-600 px-2 py-0.5 rounded-md flex items-center gap-0.5 border border-brand-100">
                          Author
                        </span>
                      )}
                      <span className="text-[10px] text-zinc-400 font-semibold">
                        {commentDate}
                      </span>
                    </div>

                    {/* Text block */}
                    <p className="text-sm text-zinc-600 leading-relaxed pl-8">
                      {comment.text}
                    </p>
                  </div>

                  {/* Deletion triggers */}
                  {canDeleteComment && (
                    <button
                      onClick={() => handleDeleteComment(comment._id)}
                      className="shrink-0 p-1.5 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                      title="Delete Comment"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 bg-zinc-50 border border-zinc-200/30 rounded-2xl">
              <p className="text-zinc-400 text-sm font-medium">
                No comments posted yet. Be the first to share your thoughts!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PostDetail;
