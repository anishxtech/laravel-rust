import { Link, router } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';
import type { Post } from '../../types/post';

interface Props {
    post: Post;
}

export default function Show({ post }: Props) {
    const destroy = () => {
        if (confirm('Delete this post?')) {
            router.delete(`/posts/${post.id}`);
        }
    };

    return (
        <AppLayout
            title={post.title}
            actions={
                <div className="flex items-center gap-2">
                    <Link
                        href={`/posts/${post.id}/edit`}
                        className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium hover:bg-zinc-100"
                    >
                        Edit
                    </Link>
                    <button
                        type="button"
                        onClick={destroy}
                        className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-500"
                    >
                        Delete
                    </button>
                </div>
            }
        >
            <article className="rounded-lg bg-white p-6 shadow-sm">
                <p className="text-xs text-zinc-400">Created {new Date(post.created_at).toLocaleString()}</p>
                <p className="mt-4 whitespace-pre-wrap leading-relaxed">{post.body}</p>
            </article>

            <Link href="/posts" className="mt-6 inline-block text-sm text-zinc-600 hover:text-zinc-900">
                ← Back to all posts
            </Link>
        </AppLayout>
    );
}
