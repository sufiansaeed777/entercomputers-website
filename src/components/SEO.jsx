import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title, 
  description, 
  keywords,
  canonical,
  image = '/logo.webp',
  breadcrumbs = []
}) => {
  const siteUrl = 'https://enter-computers.co.uk';
  const defaultTitle = 'Enter Computers - Computer Repair Shop in Gravesend | Laptop Repair Kent';
  const defaultDescription = 'Enter Computers is the leading computer repair shop in Gravesend, Kent. Professional laptop repair, PC repair, data recovery, virus removal. Call 01474 533808. Repairs from £25.';
  const defaultKeywords = 'computer repair Gravesend, laptop repair Gravesend, PC repair Kent, computer shop Gravesend, IT support Gravesend, Enter Computers';

  const finalTitle = title ? `${title} | Enter Computers Gravesend` : defaultTitle;
  const finalDescription = description || defaultDescription;
  const finalKeywords = keywords ? `${keywords}, ${defaultKeywords}` : defaultKeywords;
  const finalCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl;
  const finalImage = `${siteUrl}${image}`;

  // Generate breadcrumb schema
  const breadcrumbSchema = breadcrumbs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": crumb.url ? `${siteUrl}${crumb.url}` : undefined
    }))
  } : null;

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords} />
      <link rel="canonical" href={finalCanonical} />
      
      {/* Open Graph */}
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:url" content={finalCanonical} />
      <meta property="og:image" content={finalImage} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Enter Computers" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalImage} />
      
      {/* Additional Meta Tags */}
      <meta name="author" content="Enter Computers" />
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      
      {/* Geo Tags */}
      <meta name="geo.region" content="GB-KEN" />
      <meta name="geo.placename" content="Gravesend" />
      <meta name="geo.position" content="51.4414;0.3707" />
      <meta name="ICBM" content="51.4414, 0.3707" />
      
      {/* Breadcrumb Schema */}
      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;