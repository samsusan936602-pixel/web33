# Project recovery and future updates

Backup date: 2026-10-12 (Asia/Shanghai).
Repository: https://github.com/samsusan936602-pixel/web33 (private), branch main.
Site: https://chriszelvora.com
Server: root@47.85.106.42
Current static site: /srv/chriszelvora/current
Nginx: /etc/nginx/conf.d/chriszelvora.conf

## Update from GitHub

Clone the repository into a new working directory, run `npm ci`, then edit the source, run `npm test` and `npm run build`. If the local environment cannot run Turbopack, use `npx next build --webpack`. Upload the contents of `out/` to a NEW directory under `/srv/chriszelvora/releases/`, verify the files and permissions, then switch `current` to that release. Keep the previous release for rollback. Pushing a GitHub commit alone does not deploy the site; no automatic deployment was configured by this backup.

## Update on the server

The deployed site contains static HTML/CSS/JS, not an editable Next.js source checkout. Small static content edits are possible after making a new release copy. For components, product data, or logic changes, use the GitHub source, build it, and publish a new static release. Avoid editing the hashed JavaScript bundles directly. Server-side source builds can be arranged later in a separate source directory.

Do not run `deploy/bootstrap.sh` again: it is a record of initial setup. Do not overwrite other sites or the main Nginx configuration. For Nginx changes, back up this site's config, run `nginx -t`, and reload only after success. See DEPLOYMENT-HANDOFF.md for the deployment details.

## Backup assets

The private Release `backup-2026-10-12` stores local release/QA artifacts in `web33-local-artifacts-2026-10-12.zip`. Dependency directories, build caches and generated `out/` are reproducible and are excluded. Private keys and account credentials are retained only on the local computer, outside Git. The original server and its certificates are preserved.
