# Dev environment for Laravel for Rust: Rust + Node LTS + Laravel CLI
FROM rust:1

# Node.js LTS (needed for the Inertia/React/Vite frontend)
RUN curl -fsSL https://deb.nodesource.com/setup_lts.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*

# Laravel CLI (installs to ~/.laravel/bin)
RUN curl -fsSL https://laravel.com/install.sh | sh
ENV PATH="/root/.laravel/bin:${PATH}"

# Listen on all interfaces so Windows can reach the app
ENV SERVER_HOST=0.0.0.0 \
    SERVER_PORT=8000 \
    # Keep Rust build output inside Docker (much faster than the Windows folder)
    CARGO_TARGET_DIR=/cargo-target

WORKDIR /workspace
CMD ["sleep", "infinity"]
