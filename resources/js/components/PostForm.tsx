import { Form, Link } from '@inertiajs/react';

import type { Post } from '../types/post';

interface Props {
    post?: Post;
}

export default function PostForm({ post }: Props) {
    const action = post ? `/posts/${post.id}` : '/posts';
    const method = post ? 'put' : 'post';

    return (
        <Form action={action} method={method} className="flex flex-col gap-5 rounded-lg bg-white p-6 shadow-sm">
            {({ errors, processing }) => (
                <>
                    <label className="flex flex-col gap-1.5">
                        <span className="text-sm font-medium">Title</span>
                        <input
                            name="title"
                            defaultValue={post?.title}
                            className="rounded-md border border-zinc-300 px-3 py-2 focus:border-zinc-500 focus:outline-none"
                        />
                        {errors.title && <span className="text-sm text-red-600">{errors.title}</span>}
                    </label>

                    <label className="flex flex-col gap-1.5">
                        <span className="text-sm font-medium">Body</span>
                        <textarea
                            name="body"
                            rows={8}
                            defaultValue={post?.body}
                            className="rounded-md border border-zinc-300 px-3 py-2 focus:border-zinc-500 focus:outline-none"
                        />
                        {errors.body && <span className="text-sm text-red-600">{errors.body}</span>}
                    </label>

                    <div className="flex items-center gap-3">
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
                        >
                            {post ? 'Save changes' : 'Create post'}
                        </button>
                        <Link
                            href={post ? `/posts/${post.id}` : '/posts'}
                            className="text-sm text-zinc-600 hover:text-zinc-900"
                        >
                            Cancel
                        </Link>
                    </div>
                </>
            )}
        </Form>
    );
}
