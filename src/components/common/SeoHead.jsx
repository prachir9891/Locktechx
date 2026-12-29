import { useEffect } from 'react';
import { BRAND_NAME, SITE_URL } from '../../config/brand';

export default function SeoHead({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${BRAND_NAME}` : `${BRAND_NAME} | Smartphone Financing & EMI Device Management`;
    document.title = fullTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_URL}${path}`);
  }, [title, description, path]);

  return null;
}
