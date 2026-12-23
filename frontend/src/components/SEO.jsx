import { Helmet } from 'react-helmet-async'

const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml' }

export default function SEO({
  title = "Mohit Kumar | Security Engineer — Security Automation, AI for Security & Security for AI",
  description = "Security Engineer focused on security automation, AI for Security and Security for AI — creator of five open-source scanners for AI agents and the software supply chain, with detection engineering and published ML research.",
  keywords = "Cybersecurity Engineer, AI Engineer, Security Engineer, Security Automation, AI for Security, Security for AI, VAPT, SOC Operations, Adversarial ML, Threat Detection, Multi-Agent Systems, PyTorch, Mohit Kumar",
  ogImage = "/og-image.png",
  pathname = "/",
  ogType = "website",
  article = null   // { publishedTime, modifiedTime, section, tags: [] } for blog posts
}) {
  const siteUrl = "https://mohitkumar-mu.vercel.app"
  const canonicalUrl = `${siteUrl}${pathname}`
  const resolvedOgImage = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`
  const ext = resolvedOgImage.split('.').pop().split('?')[0].toLowerCase()
  const ogImageType = MIME[ext] || 'image/png'
  // Only the default share card is a known 1200x630; per-project screenshots
  // have arbitrary dimensions, so don't declare a size we can't guarantee.
  const isDefaultCard = resolvedOgImage.endsWith('/og-image.png')

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Mohit Kumar" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Mohit Kumar Portfolio" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={resolvedOgImage} />
      <meta property="og:image:secure_url" content={resolvedOgImage} />
      <meta property="og:image:type" content={ogImageType} />
      {isDefaultCard && <meta property="og:image:width" content="1200" />}
      {isDefaultCard && <meta property="og:image:height" content="630" />}
      <meta property="og:image:alt" content={title} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@mohitkr111" />
      <meta name="twitter:creator" content="@mohitkr111" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedOgImage} />
      <meta name="twitter:image:alt" content={title} />

      {/* Article metadata for blog posts (site-wide Person + WebSite JSON-LD
          live in index.html; per-post BlogPosting JSON-LD is emitted by the
          prerender, so this component stays free of duplicate structured data). */}
      {article && <meta property="article:published_time" content={article.publishedTime} />}
      {article && article.modifiedTime && <meta property="article:modified_time" content={article.modifiedTime} />}
      {article && <meta property="article:author" content="Mohit Kumar" />}
      {article && article.section && <meta property="article:section" content={article.section} />}
      {article && (article.tags || []).map((t) => (
        <meta key={t} property="article:tag" content={t} />
      ))}

      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  )
}
