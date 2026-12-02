import PostForm from '../../components/PostForm';
import AppLayout from '../../layouts/AppLayout';
import type { Post } from '../../types/post';

interface Props {
    post: Post;
}

export default function Edit({ post }: Props) {
    return (
        <AppLayout title="Edit post">
            <PostForm post={post} />
        </AppLayout>
    );
}
