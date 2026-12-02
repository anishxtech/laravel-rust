import PostForm from '../../components/PostForm';
import AppLayout from '../../layouts/AppLayout';

export default function Create() {
    return (
        <AppLayout title="New post">
            <PostForm />
        </AppLayout>
    );
}
