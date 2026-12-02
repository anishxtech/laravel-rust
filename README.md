# laravel-rust

<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

A [Laravel for Rust](https://laravel.com/rust/docs) app with a Docker-based development setup. You only need [Docker Desktop](https://www.docker.com/products/docker-desktop/). Rust, Node and the Laravel CLI all run inside the container.

## Getting started (Docker)

```bash
# 1. Start the app container and PostgreSQL
docker compose up -d --build

# 2. Create your .env and point it at the Docker database
cp .env.example .env
#    then set: DATABASE_URL=postgres://postgres:secret@db:5432/laravel

# 3. Install frontend packages, generate an app key and run migrations
docker compose exec app npm ci
docker compose exec app laravel key:generate
docker compose exec app laravel migrate

# 4. Start the dev server (app + queue worker + Vite)
docker compose exec app laravel dev
```

Open http://127.0.0.1:8000.

| Service | Host port | Notes |
|---|---|---|
| App | 8000 | Rust server |
| Vite | 5174 | Frontend dev server with hot reload |
| PostgreSQL | 5433 | user `postgres`, password `secret`, database `laravel`. Inside Docker, use host `db` on port 5432 |

Useful commands:

- Open a shell in the container: `docker compose exec app bash`
- Run tests: `docker compose exec app cargo test`
- Stop everything: `docker compose down` (database data is kept in a volume)

## About Laravel

Laravel for Rust is a full-stack web framework built for ambitious applications. We believe building software should be a productive, rewarding experience from day one. Laravel gives you everything you need out of the box by handling the foundational pieces of modern web development, such as:

- [Simple, fast routing engine](https://laravel.com/rust/docs/routing).
- Modern frontends in React or Vue with [Inertia](https://laravel.com/rust/docs/inertia).
- Expressive [request validation](https://laravel.com/rust/docs/validation).
- Multiple back-ends for [session](https://laravel.com/rust/docs/session) and [cache](https://laravel.com/rust/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/rust/docs/models).
- Database agnostic [schema migrations](https://laravel.com/rust/docs/migrations).
- [Robust background job processing](https://laravel.com/rust/docs/queues).
- [Concurrent task management](https://laravel.com/rust/docs/tasks).
- [Durable, fault-tolerant workflows](https://laravel.com/rust/docs/workflows).
- [Real-time event broadcasting](https://laravel.com/rust/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel for Rust has extensive and thorough [documentation](https://laravel.com/rust/docs), making it a breeze to get started with the framework. If you're new to Laravel for Rust, start with the [installation guide](https://laravel.com/rust/docs/installation).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

Laravel for Rust is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
