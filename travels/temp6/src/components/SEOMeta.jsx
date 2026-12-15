import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import seoMetadata from '../data/seoMetadata';

export default function SEOMeta() {
  const location = useLocation();
  const path = location.pathname;

  // Resolve metadata, handling exact match or default to home page
  const meta = seoMetadata[path] || seoMetadata["/"];

  useEffect(() => {
    if (!meta) return;

    // Direct DOM manipulation fallback to ensure immediate browser rendering
    document.title = meta.title;

    // Update or create meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', meta.description);

    // Update or create meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', meta.keywords);

  }, [path, meta]);

  if (!meta) return null;

  // React 19 Native Metadata Hoisting
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="keywords" content={meta.keywords} />
    </>
  );
}
