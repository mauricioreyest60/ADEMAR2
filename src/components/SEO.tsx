import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  ogType?: string;
  ogImage?: string;
  canonicalPath?: string;
}

const DEFAULT_DESCRIPTION = "Exclusivo proyecto residencial frente al mar y la ciénaga en Coveñas, Sucre. Arquitectura que respira y amenidades diseñadas para el bienestar.";

export function SEO({ 
  title, 
  description = DEFAULT_DESCRIPTION, 
  keywords, 
  ogType = 'website', 
  ogImage, 
  canonicalPath 
}: SEOProps) {
  useEffect(() => {
    // 1. Update title
    document.title = title;

    // Helper function to update or create meta tag
    const updateMetaTag = (attributeName: string, attributeValue: string, contentValue: string) => {
      let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', contentValue);
    };

    // 2. Update primary meta description
    updateMetaTag('name', 'description', description);
    updateMetaTag('name', 'title', title);

    // 3. Update keywords if provided
    if (keywords) {
      updateMetaTag('name', 'keywords', keywords);
    }

    // 4. Update Open Graph tags
    updateMetaTag('property', 'og:title', title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:type', ogType);
    if (ogImage) {
      const absoluteOgImage = ogImage.startsWith('http') 
        ? ogImage 
        : `${window.location.origin}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`;
      updateMetaTag('property', 'og:image', absoluteOgImage);
    }

    // 5. Update Twitter tags
    updateMetaTag('property', 'twitter:title', title);
    updateMetaTag('property', 'twitter:description', description);
    if (ogImage) {
      const absoluteOgImage = ogImage.startsWith('http') 
        ? ogImage 
        : `${window.location.origin}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`;
      updateMetaTag('property', 'twitter:image', absoluteOgImage);
    }

    // 6. Update Canonical Link
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    const fullHref = canonicalPath 
      ? `https://ademar2.com${canonicalPath}` 
      : window.location.href;
    canonicalTag.setAttribute('href', fullHref);

  }, [title, description, keywords, ogType, ogImage, canonicalPath]);

  return null;
}
