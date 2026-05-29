import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

const BlogCard = ({ post }) => {
  const { _id, title, content, image, tags, author, createdAt } = post;

  // Format date to: "May 29, 2026"
  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Extract a clean 100-character plain text snippet
  const snippet = content
    ? content.replace(/<[^>]*>/g, '').substring(0, 110) + '...'
    : 'Read the full article to explore insights and details...';

  // Array of beautiful modern gradients for fallbacks
  const fallbackGradients = [
    'from-violet-500 to-indigo-600',
    'from-indigo-500 to-blue-600',
    'from-rose-500 to-orange-500',
    'from-emerald-500 to-teal-600',
  ];

  // Pick a deterministic gradient based on post ID length or characters
  const gradientIndex = _id ? _id.charCodeAt(_id.length - 1) % fallbackGradients.length : 0;
  const selectedGradient = fallbackGradients[gradientIndex];

  return (
    <article className="group bg-white rounded-3xl border border-zinc-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {/* Blog Image Cover Banner */}
      <Link to={`/post/${_id}`} className="block overflow-hidden relative aspect-[16/10] bg-zinc-100">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
            onError={(e) => {
              // Fail-safe if URL fails to load: replace with gradient template
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        
        {/* Sleek SVG Geometric Gradient Fallback */}
        <div
          className={`w-full h-full bg-gradient-to-tr ${selectedGradient} flex items-center justify-center p-6 relative ${
            image ? 'hidden' : 'flex'
          }`}
        >
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <span className="text-xl font-bold tracking-tight text-white/95 font-display text-center line-clamp-3 select-none px-4">
            {title}
          </span>
        </div>
      </Link>

      {/* Card Content details */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Category Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="text-[10px] font-bold tracking-wider uppercase bg-brand-50 text-brand-600 px-2.5 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Post Title */}
        <h3 className="text-lg font-bold text-zinc-900 group-hover:text-brand-600 transition-colors leading-snug mb-2.5 line-clamp-2">
          <Link to={`/post/${_id}`}>{title}</Link>
        </h3>

        {/* Content Snippet */}
        <p className="text-sm text-zinc-500 leading-relaxed mb-6 flex-grow line-clamp-3">
          {snippet}
        </p>

        {/* Footer Meta Details */}
        <div className="border-t border-zinc-100 pt-4 mt-auto flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs font-semibold text-zinc-500">
            {/* Author Credit */}
            <div className="flex items-center gap-1.5 truncate max-w-[120px]" title={author?.name || 'Anonymous'}>
              <User className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span className="truncate">{author?.name || 'Anonymous'}</span>
            </div>
            
            {/* Date published */}
            <div className="flex items-center gap-1.5 shrink-0">
              <Calendar className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span>{formattedDate}</span>
            </div>
          </div>

          {/* Quick reading chevron link */}
          <Link
            to={`/post/${_id}`}
            className="p-1.5 rounded-full bg-zinc-50 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 text-zinc-600"
            aria-label="Read full article"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
