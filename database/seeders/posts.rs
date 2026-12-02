use laravel::db::seeder;

use crate::models::Post;

#[seeder]
pub async fn posts() -> laravel::Result<()> {
    Post::factory()
        .titled("Welcome to Laravel for Rust")
        .create()
        .await?;

    Post::factory().count(10).create().await?;

    Post::factory().short().count(5).create().await?;

    Ok(())
}
