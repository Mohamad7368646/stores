import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = 'FEMME LUXE - متجر المنتجات النسائية الفاخرة',
  description = 'اكتشفي أحدث صيحات الموضة النسائية، منتجات فاخرة بأسعار تنافسية. شحن مجاني، خصومات حصرية، ودفع آمن.',
  keywords = 'متجر نسائي, أزياء نسائية, ملابس نسائية, إكسسوارات, مجوهرات, مكياج, تخفيضات, شحن مجاني',
  ogImage = 'https://shopchic-1.preview.emergentagent.com/og-image.jpg',
  ogUrl = window.location.href,
  structuredData = null,
}) => {
  const siteName = 'FEMME LUXE';
  const twitterHandle = '@femmeluxe';

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={ogUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={ogUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="ar_SA" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={ogUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />
      <meta property="twitter:site" content={twitterHandle} />
      
      {/* Additional Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="Arabic" />
      <meta name="author" content="FEMME LUXE" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
