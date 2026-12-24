import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://digitalfrontier.pk';

interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'Digital Frontier | Custom Software, Apps & Business Automation',
    description:
      'Digital Frontier delivers custom software development, web applications, mobile apps, business automation, and cloud solutions.',
    canonicalPath: '/',
  },
  '/services': {
    title: 'Services | Digital Frontier Technologies',
    description:
      'Explore custom software development, Android & Flutter mobile apps, web applications, AI automation, and cloud infrastructure services.',
    canonicalPath: '/services',
  },
  '/solutions': {
    title: 'Solutions | Digital Frontier Technologies',
    description:
      'Ready-to-deploy digital solutions including VPN apps, mobile games, smart access control, security monitoring, and business automation.',
    canonicalPath: '/solutions',
  },
  '/about': {
    title: 'About Us | Digital Frontier Technologies (SMC-Private) Limited',
    description:
      'Learn about Digital Frontier Technologies (SMC-Private) Limited, an SECP-registered software and mobile app company based in Islamabad, Pakistan.',
    canonicalPath: '/about',
  },
  '/contact': {
    title: 'Contact Us | Digital Frontier Technologies',
    description:
      'Get in touch with Digital Frontier Technologies for custom software, mobile apps, partnerships, or enterprise security inquiries.',
    canonicalPath: '/contact',
  },
  '/privacy': {
    title: 'Privacy Policy | Digital Frontier Technologies',
    description:
      'Read the Privacy Policy for Digital Frontier Technologies websites, applications, and digital services.',
    canonicalPath: '/privacy',
  },
  '/terms': {
    title: 'Terms of Service | Digital Frontier Technologies',
    description:
      'Review the Terms of Service governing the use of Digital Frontier Technologies websites and software products.',
    canonicalPath: '/terms',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export const RouteSeo: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    const meta = ROUTE_META[normalized] ?? ROUTE_META['/'];
    const canonicalUrl = `${SITE_URL}${meta.canonicalPath}`;

    document.title = meta.title;
    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'title', meta.title);
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
  }, [pathname]);

  return null;
};
