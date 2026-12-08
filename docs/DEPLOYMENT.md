# Deployment guide

The site deploys itself. Every time you push to the `main` branch, GitHub Actions copies the site files and publishes them to GitHub Pages. You never run a command.

## One-time setup

1. Open https://github.com/babatundeawo/portfolio-website in your browser.
2. Click **Settings** (top row of tabs), then **Pages** in the left menu.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**. You should see the option save automatically.
4. Click the **Actions** tab. Open the latest run called **Deploy to GitHub Pages** and wait for the green tick.
5. Your live address is `https://babatundeawo.github.io/portfolio-website/`.

If you see a red cross, click the run, then the failed step, and read the message in red. The most common cause is a missing file after extracting the ZIP.

## Update the site later (GitHub Desktop)

1. Open GitHub Desktop and choose the `portfolio-website` repository.
2. Change a file in File Explorer (see CUSTOMIZING.md).
3. Back in GitHub Desktop, type a short summary, click **Commit to main**, then **Push origin**.
4. Wait about a minute and refresh the live site.

## Roll back

On github.com open the repository, click **Commits**, open the bad commit and click **Revert**. Merge the revert and the site redeploys.

## Custom domain

In **Settings > Pages > Custom domain**, enter your domain and follow the DNS steps GitHub shows. Then update the `canonical`, `og:url`, `sitemap.xml` and `robots.txt` addresses to your domain. The site itself uses relative paths, so it works on both addresses.

## Show hidden folders on Windows

The `.github` folder starts with a dot and can be hidden. In File Explorer click **View > Show > Hidden items**.
