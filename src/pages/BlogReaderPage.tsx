import React from 'react';
import { ArrowLeft, Calendar, Clock, User, Download } from 'lucide-react';
import { BLOG_POSTS, BlogBlock } from '../data/blogContent';

interface BlogReaderPageProps {
  slug: string;
  onBack: () => void;
  onOpenPost: (slug: string) => void;
}

function renderBlock(block: BlogBlock, idx: number) {
  switch (block.type) {
    case 'heading':
      return (
        <h2
          key={idx}
          className="font-display mt-8 text-2xl font-bold text-[#1A1A1A]"
        >
          {block.text}
        </h2>
      );
    case 'quote':
      return (
        <blockquote
          key={idx}
          className="mt-6 rounded-[8px] border-l-4 border-[#1B5E20] bg-[#F7FAF7] p-5"
        >
          <p className="text-base italic leading-relaxed text-[#1A1A1A]">
            “{block.text}”
          </p>
          {block.cite && (
            <cite className="mt-2 block text-xs font-semibold not-italic text-[#1B5E20]">
              — {block.cite}
            </cite>
          )}
        </blockquote>
      );
    case 'list':
      return (
        <ul key={idx} className="mt-5 space-y-2.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4A554C]">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B5E20]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'paragraph':
    default:
      return (
        <p key={idx} className="mt-4 text-[15px] leading-relaxed text-[#4A554C]">
          {block.text}
        </p>
      );
  }
}

export const BlogReaderPage: React.FC<BlogReaderPageProps> = ({
  slug,
  onBack,
  onOpenPost,
}) => {
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main className="mx-auto max-w-[800px] px-4 py-20 text-center">
        <p className="text-sm font-semibold text-[#1A1A1A]">
          Article not found.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 inline-flex items-center gap-2 rounded-[8px] border border-[#1B5E20] px-5 py-2.5 text-xs font-semibold text-[#1B5E20]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Blogs</span>
        </button>
      </main>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main className="mx-auto max-w-[900px] bg-[#FFFFFF] px-4 py-10 sm:px-6 lg:px-8">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-[8px] border border-[#1B5E20]/25 px-4 py-2 text-xs font-semibold text-[#1B5E20] transition-colors hover:bg-[#F7FAF7]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All Articles</span>
      </button>

      {/* Article header */}
      <header className="mt-6">
        <h1
          className="font-display font-bold text-[#1A1A1A] text-balance"
          style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.75rem)', lineHeight: 1.2 }}
        >
          {post.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#4A554C]">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" />
            {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>
      </header>

      {/* Cover image */}
      <div className="mt-6 overflow-hidden rounded-[8px] border border-[#1B5E20]/20 bg-[#F7FAF7]">
        <img
          src={post.coverImage}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="h-auto w-full object-cover"
        />
      </div>

      {/* Article body */}
      <article className="mt-8">
        {post.content.map((block, idx) => renderBlock(block, idx))}
      </article>

      {/* CTA */}
      <section className="mt-12 flex flex-col gap-4 rounded-[8px] border border-[#1B5E20]/20 bg-[#F7FAF7] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-[#1A1A1A]">
            Put these practices into action
          </p>
          <p className="mt-1 text-xs text-[#4A554C]">
            Fiqah brings the Quran, hadith, and prayer times together—offline and
            ad-free.
          </p>
        </div>
        <a
          href="https://play.google.com/store/apps/details?id=com.rustinnovations.fiqah"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#1B5E20] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2E7D32]"
        >
          <Download className="h-4 w-4" />
          <span>Download Fiqah</span>
        </a>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-[#1A1A1A]">
            Related Articles
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onOpenPost(rel.slug)}
                className="rounded-[8px] border border-[#1B5E20]/20 bg-[#FFFFFF] p-5 text-left transition-shadow hover:shadow-md"
              >
                <h3 className="font-display text-base font-bold text-[#1A1A1A]">
                  {rel.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4A554C]">
                  {rel.excerpt}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};