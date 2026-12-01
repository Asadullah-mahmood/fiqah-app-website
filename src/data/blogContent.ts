export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  coverImage: string;
  content: BlogBlock[];
}

export type BlogBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'list'; items: string[] };

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'fiqah-launch-playstore',
    title: 'Fiqah Is Officially on the Google Play Store',
    excerpt:
      'The first wheel is in motion. Fiqah has officially launched on the Play Store—bringing offline Quran, verified Hadith, and local prayer times to your pocket, ad-free.',
    author: 'Rust Innovations Editorial',
    date: '1 December 2026',
    readTime: '4 min read',
    coverImage: 'https://play-lh.googleusercontent.com/qCRq2NAZPKtlAliM-fUE_e1dTl7lhjiss-mYCUlQPDVkt3mo46P38VZQvZFR3e9p3yNo1zWRn3vagAvUZH_yqhA=w832-h470-rw',
    content: [
      {
        type: 'paragraph',
        text: 'After months of design, development, and scholarly review, we are proud to announce that Fiqah is officially live on the Google Play Store. This is the first wheel of a journey we hope will serve Muslims around the world for years to come.',
      },
      { type: 'heading', text: 'What’s available at launch' },
      {
        type: 'list',
        items: [
          'Complete offline Holy Quran with Uthmani script and verse-by-verse translations.',
          'Verified Hadith collections with narrator chains and authenticity grading.',
          'Local prayer times and Adhan notifications calculated on-device.',
          'Tasbih counter and Qibla compass for everyday worship.',
          'No ads, no subscriptions, no hidden charges—ever.',
        ],
      },
      { type: 'heading', text: 'Built for daily worship' },
      {
        type: 'paragraph',
        text: 'Fiqah was built around a single idea: sacred reading should never depend on signal strength or be interrupted by distractions. Every core feature works fully offline, and the interface stays calm and legible—designed for the moments you actually use it.',
      },
      {
        type: 'quote',
        text: 'The most beloved deeds to Allah are those that are most consistent, even if they are small.',
        cite: 'Sahih al-Bukhari',
      },
      { type: 'heading', text: 'What comes next' },
      {
        type: 'paragraph',
        text: 'This launch is just the beginning. We are already working on expanded recitations, additional translations, and deeper Fiqh references. If you spot an issue or have a suggestion, reach out—your feedback will directly shape the next releases.',
      },
      {
        type: 'paragraph',
        text: 'Fiqah is free, ad-free, and built as a waqf by the Rust Innovations IT Department. Download it today on the Play Store and begin your daily routine with clarity.',
      },
    ],
  },
];