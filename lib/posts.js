const posts = [
  {
    slug: 'starting-the-archive',
    title: 'Starting the archive',
    date: '2024-01-10',
    body: [
      'Old projects are easy to lose. A folder gets renamed, a laptop dies, and the only copy goes with it.',
      'This journal follows the work of rebuilding small projects with the tools that were current when each idea first came up.',
      'The rule is simple: one idea, one folder, and nothing that needs a server to understand.',
    ],
  },
  {
    slug: 'choosing-period-tools',
    title: 'Choosing period tools',
    date: '2024-02-02',
    body: [
      'A project from the jQuery years should not suddenly depend on a modern bundler.',
      'Pinning the Node version next to the code helps more than any note in a README. The build either works or it does not.',
    ],
  },
];

export function getPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug) {
  return posts.find((post) => post.slug === slug);
}

export function readingTime(post) {
  const words = post.body.join(' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
}
