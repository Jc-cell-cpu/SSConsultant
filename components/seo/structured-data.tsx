interface StructuredDataProps {
  type: "Organization" | "WebSite" | "Article" | "Service"
  data: Record<string, any>
}

export function StructuredData({ type, data }: StructuredDataProps) {
  const getStructuredData = () => {
    const baseData = {
      "@context": "https://schema.org",
      "@type": type,
      ...data,
    }

    if (type === "Organization") {
      return {
        ...baseData,
        name: "GST & Tax Pro",
        url: "https://gsttaxpro.com",
        logo: "https://gsttaxpro.com/logo.png",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9876543210",
          contactType: "customer service",
          availableLanguage: ["English", "Hindi"],
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "123 Business District",
          addressLocality: "Mumbai",
          addressRegion: "Maharashtra",
          postalCode: "400001",
          addressCountry: "IN",
        },
        sameAs: ["https://www.linkedin.com/company/gsttaxpro", "https://twitter.com/gsttaxpro"],
      }
    }

    if (type === "WebSite") {
      return {
        ...baseData,
        name: "GST & Tax Pro",
        url: "https://gsttaxpro.com",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://gsttaxpro.com/search?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      }
    }

    return baseData
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(getStructuredData()),
      }}
    />
  )
}
