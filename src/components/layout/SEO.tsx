import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { company } from '../../data/company';

interface SEOProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description = 'Digital Frontier delivers custom software development, web applications, mobile apps, business automation, and cloud solutions.',
  canonicalPath,
}) => {
  const location = useLocation();
  const siteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://digitalfrontier.tech';
  
  const currentPath = canonicalPath || location.pathname;
  const fullCanonicalUrl = `${siteUrl}${currentPath === '/' ? '' : currentPath}`;

  const pageTitle = title || 'Digital Frontier | Custom Software, Apps & Business Automation';

  useEffect(() => {
    // 1. Update document title
    document.title = pageTitle;

    // 2. Helper to set or create meta tag
    const setMetaTag = (attr: string, key: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 3. Helper for link tag (canonical)
    const setCanonicalLink = (href: string) => {
      let element = document.querySelector('link[rel="canonical"]');
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', 'canonical');
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    // Standard Meta
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'title', pageTitle);

    // Open Graph
    setMetaTag('property', 'og:title', pageTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', fullCanonicalUrl);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:site_name', company.name);

    // Twitter
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', pageTitle);
    setMetaTag('name', 'twitter:description', description);

    // Canonical
    setCanonicalLink(fullCanonicalUrl);

    // Organization & WebSite JSON-LD
    const organizationSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: company.legalName,
      legalName: company.legalName,
      url: siteUrl,
      description: company.tagline,
    };

    if (company.email) organizationSchema.email = company.email;
    if (company.phone) organizationSchema.telephone = company.phone;
    if (company.address) {
      organizationSchema.address = {
        '@type': 'PostalAddress',
        streetAddress: company.address,
      };
    }

    const websiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: company.name,
      url: siteUrl,
    };

    // Append / update JSON-LD script tags
    let scriptOrg = document.getElementById('jsonld-organization');
    if (!scriptOrg) {
      scriptOrg = document.createElement('script');
      scriptOrg.id = 'jsonld-organization';
      scriptOrg.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptOrg);
    }
    scriptOrg.textContent = JSON.stringify(organizationSchema);

    let scriptWeb = document.getElementById('jsonld-website');
    if (!scriptWeb) {
      scriptWeb = document.createElement('script');
      scriptWeb.id = 'jsonld-website';
      scriptWeb.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptWeb);
    }
    scriptWeb.textContent = JSON.stringify(websiteSchema);

  }, [pageTitle, description, fullCanonicalUrl, siteUrl]);

  return null;
};
