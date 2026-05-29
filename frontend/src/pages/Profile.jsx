import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { User, Mail, Calendar, Eye, Edit3, Trash2, PenSquare, FileText } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all posts and filter client-side for author ownership
  const fetchUserPosts = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/posts');
      if (res.data.success) {
        // Filter posts owned by current user
        const filtered = res.data.data.filter((post) => post.author?._id === user._id);
        setUserPosts(filtered);
      }
    } catch (error) {
      console.error('Failed to retrieve user posts:', error);
      addToast('Could not load dashboard details.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchUserPosts();
    }
  }, [user?._id]);

  // Inline delete post handler
  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this article? This action cannot be undone.')) {
      return;
    }

    try {
      const res = await axios.delete(`/api/posts/${postId}`);
      if (res.data.success) {
        setUserPosts(userPosts.filter((post) => post._id !== postId));
        addToast('Blog post deleted successfully.', 'success');
      }
    } catch (error) {
      console.error('Failed to delete post:', error);
      addToast('Failed to delete article.', 'error');
    }
  };

  const formattedJoinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : 'Recently';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 page-fade-in">
      
      {/* Profile Overview Card */}
      <section className="bg-white border border-zinc-200/60 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-center shadow-sm">
        {/* Large initial avatar */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-600 font-display font-extrabold text-3xl sm:text-4xl shadow-sm shrink-0 uppercase select-none">
          {user?.name ? user.name[0] : 'U'}
        </div>

        {/* User stats details */}
        <div className="space-y-4 text-center md:text-left flex-grow">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight font-display">
              {user?.name}
            </h2>
            <div className="mt-1.5 flex flex-wrap justify-center md:justify-start items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-zinc-500">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-zinc-400" />
                {user?.email}
              </span>
              <span className="hidden sm:inline w-1.5 h-1.5 bg-zinc-200 rounded-full"></span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                Joined in {formattedJoinDate}
              </span>
            </div>
          </div>
        </div>

        {/* Performance Metric Pill */}
        <div className="border-t sm:border-t-0 md:border-l border-zinc-100 pt-4 md:pt-0 md:pl-8 flex gap-6 select-none shrink-0 w-full md:w-auto justify-center">
          <div className="text-center">
            <span className="block text-3xl font-extrabold text-brand-600 font-display">
              {userPosts.length}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mt-1 block">
              Active Articles
            </span>
          </div>
        </div>
      </section>

      {/* Publications Management Panel */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-zinc-500" />
            <h3 className="text-lg font-bold text-zinc-900 font-display">
              Manage Your Publications
            </h3>
          </div>
          <Link
            to="/create"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white bg-brand-600 hover:bg-brand-700 px-4 py-2.5 rounded-xl transition-colors shadow-sm"
          >
            <PenSquare className="w-3.5 h-3.5" />
            Write Article
          </Link>
        </div>

        {/* Authored posts list */}
        <div className="space-y-3">
          {loading ? (
            // Spinner skeleton row
            [1, 2].map((idx) => (
              <div key={idx} className="bg-white border border-zinc-200/50 p-4 rounded-2xl animate-pulse h-16"></div>
            ))
          ) : userPosts.length > 0 ? (
            userPosts.map((post) => {
              const postDate = new Date(post.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              });

              return (
                <div
                  key={post._id}
                  className="bg-white border border-zinc-200/60 p-4 rounded-2xl shadow-sm hover:border-zinc-300 transition-all flex items-center justify-between gap-4 page-fade-in"
                >
                  {/* Article mini preview */}
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center font-display font-extrabold text-brand-600 text-sm shrink-0 select-none uppercase">
                      {post.title ? post.title[0] : 'B'}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-zinc-950 truncate hover:text-brand-600 transition-colors pr-2">
                        <Link to={`/post/${post._id}`}>{post.title}</Link>
                      </h4>
                      <span className="text-[10px] font-semibold text-zinc-400">
                        Published on {postDate}
                      </span>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Link
                      to={`/post/${post._id}`}
                      className="p-2 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-50 rounded-lg transition-colors"
                      title="View Article"
                    >
                      <Eye className="w-4.5 h-4.5" />
                    </Link>
                    <Link
                      to={`/edit/${post._id}`}
                      className="p-2 text-zinc-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                      title="Edit Article"
                    >
                      <Edit3 className="w-4.5 h-4.5" />
                    </Link>
                    <button
                      onClick={() => handleDeletePost(post._id)}
                      className="p-2 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Delete Article"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            // Empty publications state
            <div className="text-center py-16 bg-white border border-zinc-200/60 rounded-3xl shadow-sm px-6 max-w-md mx-auto space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-zinc-900 font-display">No publications drafted yet</h4>
                <p className="text-zinc-400 text-xs leading-relaxed max-w-xs mx-auto">
                  You haven't written any blog posts yet. Start drafting your first article to share your ideas with the world!
                </p>
              </div>
              <Link
                to="/create"
                className="inline-block text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 px-5 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                Write Your First Article
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Profile;
