import { notFound } from 'next/navigation';
import { formatDate, getPost, getPosts } from '../../../lib/posts';

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }) {
  return { title: getPost(params.slug)?.title };
}

export default function Post({ params }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <main>
      <h1 id="post">{post.title}</h1>
      <p className="meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      {post.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </main>
  );
}
