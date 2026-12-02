import { Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

interface Props {
    title: string;
    actions?: ReactNode;
    children: ReactNode;
}

export default function AppLayout({ title, actions, children }: Props) {
    const { toast } = usePage().flash;

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-800">
            <Head title={title} />

            <nav className="border-b border-zinc-200 bg-white">
                <div className="mx-auto flex max-w-3xl items-center gap-6 px-4 py-3 text-sm">
                    <Link href="/" className="font-semibold text-[#F53003]">
                        Laravel Rust
                    </Link>
                    <Link href="/posts" className="text-zinc-600 hover:text-zinc-900">
                        Posts
                    </Link>
                </div>
            </nav>

            <main className="mx-auto max-w-3xl px-4 py-8">
                {typeof toast === 'string' && (
                    <div role="status" className="mb-6 rounded-md bg-green-50 px-4 py-3 text-sm text-green-800">
                        {toast}
                    </div>
                )}

                <div className="mb-6 flex items-center justify-between gap-4">
                    <h1 className="text-2xl font-semibold">{title}</h1>
                    {actions}
                </div>

                {children}
            </main>
        </div>
    );
}
