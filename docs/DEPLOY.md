# Deploy to cPanel (Git Version Control)

GitHub Actions builds the site and commits the output of `dist/` to the `production` branch.
cPanel clones that branch and copies it into `public_html` using `.cpanel.yml`.
Never edit `production` by hand: cPanel needs a clean tree and fast-forward history.

## 1. One-time: GitHub

1. Push the repository to GitHub with `main` as the default branch.
2. Settings > Actions > General > Workflow permissions: **Read and write**.
3. Push to `main` once. The **Deploy** workflow creates the `production` branch.

## 2. One-time: cPanel

1. Edit `deploy/.cpanel.yml`: replace `CPANEL_USER` with the cPanel account name. Commit and push.
2. **Private repo only**: in cPanel > Terminal (or SSH) create a key with
   `ssh-keygen -t ed25519 -f ~/.ssh/github_lara -N ""`, add `~/.ssh/github_lara.pub` to GitHub
   (repo > Settings > Deploy keys, read-only), and add to `~/.ssh/config`:
   ```
   Host github.com
     IdentityFile ~/.ssh/github_lara
   ```
   Then run `ssh -T git@github.com` once to accept the host key.
3. cPanel > **Git Version Control** > Create:
   - Clone URL: `git@github.com:OWNER/REPO.git` (private) or the `https://` URL (public).
   - Repository path: outside `public_html`, e.g. `/home/CPANEL_USER/repositories/lara-web`.
   - Name: `lara-web`.
4. Open Manage > **Basic Information** > Checked-out branch: `production`.
5. Copy `contact-config.example.php` to `/home/CPANEL_USER/contact-config.php` (outside
   `public_html`) and fill in real values. Requires PHP 8.1 or newer.

## 3. Every deploy (manual)

cPanel > Git Version Control > Manage > **Pull or Deploy**:

1. **Update from Remote**
2. **Deploy HEAD Commit**

Deployment logs: `~/.cpanel/logs/vc_*_git_deploy.log`.

## 4. Optional: automatic deploy

If the host allows API tokens:

1. cPanel > Security > **Manage API Tokens** > create a token (set an expiry).
2. GitHub > Settings > Secrets and variables > Actions, add:
   - `CPANEL_HOST` (e.g. `server.example.com`, no protocol, no port)
   - `CPANEL_USER`
   - `CPANEL_TOKEN`
   - `CPANEL_REPO_ROOT` (e.g. `/home/CPANEL_USER/repositories/lara-web`)
3. The workflow then calls `VersionControl/update` and `VersionControlDeployment/create`
   on port 2083 after publishing. Without the secrets, that step is skipped.

## Notes

- Removed files are not deleted from `public_html` (no `--delete`), so other content there
  (e.g. `.well-known`) is safe. Clean up obsolete files manually if needed.
- After the first deploy, check: HTTPS redirect, `/404-que-no-existe` shows the custom 404,
  `/_astro/*` responds with `Cache-Control: public, max-age=31536000, immutable`.
