(async function showReleaseDownloads() {
  const link = document.getElementById('windows-download');
  const label = document.getElementById('download-count');
  if (!link || !label) return;

  const [tag, filename] = new URL(link.href).pathname.split('/').slice(-2);
  const repository = 'milagroheart/tikhd-pc';
  const releaseUrl = `https://github.com/${repository}/releases/download/${tag}/${filename}`;

  try {
    const response = await fetch(`https://api.github.com/repos/${repository}/releases/tags/${tag}`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) return;

    const release = await response.json();
    const asset = release.assets.find(item => item.name === filename && item.browser_download_url === releaseUrl);
    if (!asset) return;

    link.href = releaseUrl;
    link.removeAttribute('download');
    if (!Number.isSafeInteger(asset.download_count) || asset.download_count < 0) return;

    const total = asset.download_count.toLocaleString(document.documentElement.lang);
    label.textContent = label.dataset.label.replace('{count}', total);
    label.hidden = false;
  } catch {
    // Leave the Pages download available when the release cannot be fetched.
  }
})();
