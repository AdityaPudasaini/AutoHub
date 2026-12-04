# Changelog

All notable changes to AutoHub are listed here. The version number is in the `VERSION` file.
The same list, for customers, is in the guide: `documentation/index.html`.

## 1.1.0

### Changed

- Updated the libraries of the website and the API to their latest minor and patch versions, including Prisma 5.22, TypeScript 5.9 and react-hook-form 7.92.
- Upgraded to new major versions: zod 4.6.7 and @hookform/resolvers 7.0.10 (website form checks) and nodemailer 10.6.2 (email sending).

### Fixed

- The admin sidebar now stays in place while the page scrolls; only the content moves.
- Running `update.sh` again after a failed update no longer overwrites `previous-version/`; the old program files are kept until an update succeeds.

## 1.0.1

### Security

- Updated Next.js (the website framework) from 16.3.8 to 16.4.6, which includes fixes for published security advisories.

## 1.0.0

First release.

### Added

- Business listings with search and filters, listing pages, reviews and ratings, bookings and enquiries.
- Owner dashboard, visitor chat on each listing (with optional AI answers and owner takeover) and an admin panel with an audit log.
- One-command installer (`install.sh`) and a browser-based first-run setup at `/install`.
- Guided email setup (`setup-smtp.sh`).
- Updater (`update.sh`): full replace that keeps `.env`, `backups/` and `install-credentials.txt`, with steps to go back if an update fails.
- Backup and restore scripts, including a `verify` mode, a daily backup at 02:00 and a weekly check (Sundays 03:30) that the newest backup restores, both scheduled by the installer (`--no-backup` turns them off).
- `create-admin.sh` to create an admin account or reset a forgotten password.
- `status.sh`, a read-only check of the containers, API, disk space, backups, settings and HTTPS.
- Nine starter categories, created when the first admin account is set up.
- Docker log size limits (3 files of 10 MB per service) so logs cannot fill the server disk.
- Customer guide in `documentation/index.html`.
