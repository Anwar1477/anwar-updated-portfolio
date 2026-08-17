import { useEffect, useState } from 'react';

// Lazily indexes every image in src/assets by a normalized filename key.
// Using `eager: false` means a file is only fetched/bundled if a component
// actually resolves its key — unrelated assets never end up in the build.
const loaders = import.meta.glob('../assets/*.{png,jpg,jpeg,jfif,webp,svg,avif}', {
  import: 'default',
});

function normalize(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

const loaderMap = {};
for (const path in loaders) {
  const filename = path.split('/').pop().replace(/\.[^.]+$/, '');
  loaderMap[normalize(filename)] = loaders[path];
}

/**
 * Resolves an asset in src/assets by a loose key (e.g. "academy-lms" matches
 * "academy-lms.jfif", "AcademyLMS.png", "academy_lms.webp", etc). Returns
 * `null` while loading or when no matching file exists, so callers can
 * render a placeholder without breaking the build.
 */
export function useAssetImage(key) {
  const [src, setSrc] = useState(null);

  useEffect(() => {
    const loader = key ? loaderMap[normalize(key)] : null;
    if (!loader) {
      setSrc(null);
      return undefined;
    }

    let cancelled = false;
    loader().then((url) => {
      if (!cancelled) setSrc(url);
    });

    return () => {
      cancelled = true;
    };
  }, [key]);

  return src;
}
