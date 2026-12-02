import { Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';
import type { Post } from '../../types/post';

interface Props {
    posts: Post[];
}

export default function Index({ posts }: Props) {
    return (
        <AppLayout
            title="Posts"
            actions={
                <Link
                    href="/posts/create"
                    className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
                >
                    New post
                </Link>
            }
        >
            {posts.length === 0 ? (
                <p className="rounded-lg bg-white p-6 text-center text-zinc-500 shadow-sm">
                    No posts yet. Create your first one!
                </p>
            ) : (
                <ul className="flex flex-col gap-3">
                    {posts.map((post) => (
                        <li key={post.id}>
                            <Link
                                href={`/posts/${post.id}`}
                                className="block rounded-lg bg-white p-5 shadow-sm transition hover:shadow-md"
                            >
                                <h2 className="font-medium">{post.title}</h2>
                                <p className="mt-1 line-clamp-2 text-sm text-zinc-500">{post.body}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </AppLayout>
    );
}
