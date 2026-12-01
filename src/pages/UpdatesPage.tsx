import React from 'react';
import { ArrowRight, Calendar, BookOpen } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogContent';

interface UpdatesPageProps {
  onOpenPost: (slug: string) => void;
}

export const UpdatesPage: React.FC<UpdatesPageProps> = ({ onOpenPost }) => {
  return (
    <main className="mx-auto max-w-[1376px] bg-[#FFFFFF] px-4 py-10 sm:px-6 lg:px-8">
      {/* ── Header ── */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#1B5E20]/15 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#1B5E20]">
            Blog · Reflections &amp; Guides
          </p>
          <h1
            className="font-display mt-2 font-bold text-[#1A1A1A] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.35rem)', lineHeight: 1.1 }}
          >
            Insights for Everyday Worship
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A554C] sm:text-base">
            Practical guides, scholarly reflections, and behind-the-scenes notes
            on building a calmer, more consistent daily worship routine.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-[8px] border border-[#1B5E20]/15 bg-[#F7FAF7] px-4 py-2.5 text-xs text-[#4A554C]">
          <BookOpen className="h-4 w-4 text-[#1B5E20]" />
          <span>{BLOG_POSTS.length} articles published</span>
        </div>
      </div>

      {/* ── Blog Grid ── */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            className="group flex flex-col overflow-hidden rounded-[8px] border border-[#1B5E20]/20 bg-[#FFFFFF] transition-shadow hover:shadow-md"
          >
            {/* Cover image */}
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#F7FAF7]">
              <img
                src={post.coverImage}
                alt={post.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2 text-[11px] text-[#4A554C]">
                <Calendar className="h-3.5 w-3.5" />
                <span>{post.date}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="font-display mt-3 text-lg font-bold leading-snug text-[#1A1A1A]">
                {post.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4A554C]">
                {post.excerpt}
              </p>

              <div className="mt-auto flex items-center justify-between border-t border-[#1B5E20]/10 pt-4">
                <span className="text-[11px] text-[#4A554C]">{post.author}</span>
                <button
                  type="button"
                  onClick={() => onOpenPost(post.slug)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B5E20] transition-colors hover:text-[#2E7D32]"
                >
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};