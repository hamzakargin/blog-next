import Link from 'next/link';
import { formatDate, getPosts, readingTime } from '../lib/posts';

export default function Home() {
  return (
    <main>
      <h1>Journal</h1>
      {getPosts().map((post) => (
        <article key={post.slug}>
          <h2>
            <Link href={`/posts/${post.slug}`}>{post.title}</Link>
          </h2>
          <p className="meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingTime(post)} min read
          </p>
          <p>{post.body[0]}</p>
        </article>
      ))}
    </main>
  );
}
