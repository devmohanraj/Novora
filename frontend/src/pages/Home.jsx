import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import BlogCard from '../components/BlogCard';
import { Search, SlidersHorizontal, RefreshCw, Feather, BookOpen } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState('');
  
  const { addToast } = useToast();

  // Define static, beautiful tag choices for categorizing blogs
  const categories = ['Technology', 'Design', 'Lifestyle', 'Travel', 'Wellness'];

  // Fetch blogs based on active search queries and tags
  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      let url = '/api/posts';
      const params = new URLSearchParams();
      
      if (searchQuery) params.append('search', searchQuery);
      if (activeTag) params.append('tag', activeTag);
      
      const queryString = params.toString();
      if (queryString) url += `?${queryString}`;

      const res = await axios.get(url);
      if (res.data.success) {
        setPosts(res.data.data);
      }
    } catch (error) {
      console.error('Failed to load posts:', error);
      addToast('Could not load blog posts. Please check your connection.', 'error');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, activeTag, addToast]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Clear all filters back to default
  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveTag('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 page-fade-in">
      
      {/* Hero Welcome banner */}
      <header className="relative overflow-hidden rounded-3xl bg-zinc-900 text-white py-14 px-8 sm:px-12 md:px-16 shadow-xl shadow-zinc-200/50">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 max-w-2xl space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-brand-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Feather className="w-3.5 h-3.5 animate-bounce" />
            Explore new viewpoints
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-none font-display">
            Stories, ideas & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-violet-200">intellect</span> shared.
          </h1>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-lg">
            Welcome to Novora, a beautifully minimal blogging experience designed to empower deep reflection, clean formatting, and global writer conversations.
          </p>
          <div className="pt-2">
            <Link
              to="/create"
              className="inline-flex items-center gap-2 font-semibold bg-white text-zinc-900 hover:bg-brand-50 px-6 py-3 rounded-2xl transition-all duration-300 text-sm shadow-lg shadow-black/10"
            >
              <BookOpen className="w-4 h-4 text-brand-600" />
              Start Writing Now
            </Link>
          </div>
        </div>
      </header>

      {/* Filter and Search Panel */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          
          {/* Tag filters pill lists */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setActiveTag('')}
              className={`text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-full transition-all duration-200 ${
                !activeTag
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-100'
                  : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-600'
              }`}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTag(cat)}
                className={`text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-full transition-all duration-200 ${
                  activeTag === cat
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-100'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-zinc-200 rounded-2xl bg-white text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Query details row */}
        {(searchQuery || activeTag) && (
          <div className="flex items-center justify-between bg-zinc-50 border border-zinc-200/50 px-5 py-3 rounded-2xl">
            <div className="text-sm font-semibold text-zinc-500">
              Showing results for:{' '}
              {activeTag && <span className="text-zinc-800">Tag: "{activeTag}"</span>}
              {searchQuery && activeTag && <span className="mx-2">•</span>}
              {searchQuery && <span className="text-zinc-800">Keyword: "{searchQuery}"</span>}
              <span className="ml-1.5 text-xs text-zinc-400 font-bold bg-zinc-200/50 px-2 py-0.5 rounded-full">
                {posts.length} found
              </span>
            </div>
            <button
              onClick={handleClearFilters}
              className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Blogs Grid or Loader */}
      <main>
        {loading ? (
          // SKELETON LOADER GRID
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((skeletonIdx) => (
              <div key={skeletonIdx} className="bg-white rounded-3xl border border-zinc-200/60 overflow-hidden flex flex-col h-full animate-pulse">
                <div className="aspect-[16/10] bg-zinc-200"></div>
                <div className="p-6 flex-grow space-y-4">
                  <div className="h-4 bg-zinc-200 rounded w-1/3"></div>
                  <div className="space-y-2">
                    <div className="h-6 bg-zinc-200 rounded w-5/6"></div>
                    <div className="h-6 bg-zinc-200 rounded w-2/3"></div>
                  </div>
                  <div className="space-y-1.5 pt-2">
                    <div className="h-4 bg-zinc-200 rounded w-full"></div>
                    <div className="h-4 bg-zinc-200 rounded w-full"></div>
                  </div>
                  <div className="border-t border-zinc-100 pt-4 flex items-center justify-between">
                    <div className="h-4 bg-zinc-200 rounded w-1/2"></div>
                    <div className="w-8 h-8 bg-zinc-200 rounded-full"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : posts.length > 0 ? (
          // DYNAMIC GRID
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <div key={post._id} className="page-fade-in">
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        ) : (
          // ELEGANT EMPTY STATE
          <div className="text-center py-20 bg-white border border-zinc-200/60 rounded-3xl shadow-sm max-w-xl mx-auto px-6 space-y-6 page-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 mx-auto shadow-sm">
              <Feather className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-zinc-900 font-display">No articles found</h3>
              <p className="text-zinc-400 text-sm max-w-sm mx-auto leading-relaxed">
                We couldn't find any articles matching your search criteria. Try modifying your search keywords or choosing another category tag!
              </p>
            </div>
            <button
              onClick={handleClearFilters}
              className="text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-800 px-5 py-3 rounded-xl transition-colors shadow-sm"
            >
              Show All Articles
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
