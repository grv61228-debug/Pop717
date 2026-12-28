import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageMeta } from '../data/siteConfig';
import type { BlogPost } from '../data/blogPosts';
import { FAQ_ITEMS } from '../data/faqs';

interface SeoHeadProps {
  path: string;
  page?: PageMeta;
  blogPost?: BlogPost;
  isNotFound?: boolean;
}

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({ path, page, blogPost, isNotFound }: SeoHeadProps) {
  useEffect(() => {
    const title = isNotFound
      ? 'Page Not Found | POP717'
      : blogPost
        ? blogPost.seoTitle
        : page?.seoTitle ?? 'POP717 – App Info, Login, Register & Platform Guide';

    const description = isNotFound
      ? 'The requested page could not be found on pop717game.cv. Use the navigation menu or HTML sitemap to browse available POP717 guides.'
      : blogPost
        ? blogPost.metaDescription
        : page?.metaDescription ??
          'Explore POP717 app information, login and registration guides, game categories, safety tips, customer support details, and platform policies on pop717game.cv.';

    const canonicalUrl = `${SITE_CONFIG.domain}${path === '/' ? '/' : path}`;
    const ogType = blogPost ? 'article' : 'website';

    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      isNotFound ? 'noindex, follow' : 'index, follow',
    );
    upsertLink('canonical', canonicalUrl);

    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    // Dynamic JSON-LD structured data
    const schemaId = 'pop717-route-schema';
    const existing = document.getElementById(schemaId);
    if (existing) {
      existing.remove();
    }

    if (!isNotFound) {
      const graph: Record<string, unknown>[] = [];

      // BreadcrumbList for all inner pages
      if (path !== '/') {
        const items: Array<Record<string, unknown>> = [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'POP717',
            item: `${SITE_CONFIG.domain}/`,
          },
        ];

        if (blogPost) {
          items.push({
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${SITE_CONFIG.domain}/blog`,
          });
          items.push({
            '@type': 'ListItem',
            position: 3,
            name: blogPost.title,
            item: canonicalUrl,
          });
        } else if (page) {
          items.push({
            '@type': 'ListItem',
            position: 2,
            name: page.navLabel,
            item: canonicalUrl,
          });
        }

        graph.push({
          '@type': 'BreadcrumbList',
          itemListElement: items,
        });
      }

      if (blogPost) {
        graph.push({
          '@type': 'Article',
          headline: blogPost.title,
          description: blogPost.metaDescription,
          datePublished: blogPost.publishedISO,
          dateModified: blogPost.publishedISO,
          mainEntityOfPage: canonicalUrl,
          publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.brandName,
            url: `${SITE_CONFIG.domain}/`,
          },
        });
      } else if (page) {
        graph.push({
          '@type': page.schemaType,
          name: page.pageTitle,
          url: canonicalUrl,
          description: page.metaDescription,
        });

        if (path === '/faq') {
          graph.push({
            '@type': 'FAQPage',
            mainEntity: FAQ_ITEMS.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          });
        }
      }

      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = schemaId;
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      document.head.appendChild(script);
    }
  }, [path, page, blogPost, isNotFound]);

  return null;
}
