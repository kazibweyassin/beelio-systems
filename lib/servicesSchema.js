// Service Schema for SEO - Service structured data
export const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://beelio.tech',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Services',
      item: 'https://beelio.tech/services',
    },
  ],
};

export const serviceOfferingsSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Service',
        name: 'Custom Software Products',
        description:
          'Web and mobile applications, platforms, internal tools, and APIs designed around users and business requirements.',
        provider: {
          '@type': 'Organization',
          name: 'Beelio Technologies',
          url: 'https://beelio.tech',
        },
        areaServed: ['Uganda', 'Africa'],
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Service',
        name: 'AI Product Development',
        description:
          'Practical AI features and integrations designed around the product, its users, data, and technical constraints.',
        provider: {
          '@type': 'Organization',
          name: 'Beelio Technologies',
          url: 'https://beelio.tech',
        },
        areaServed: ['Uganda', 'Africa'],
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'Service',
        name: 'Product Modernization',
        description:
          'Improvements to existing software, integrations, and product experiences without replacing systems that still work.',
        provider: {
          '@type': 'Organization',
          name: 'Beelio Technologies',
          url: 'https://beelio.tech',
        },
        areaServed: ['Uganda', 'Africa'],
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': 'Service',
        name: 'Client Growth System',
        description:
          'A website connected to WhatsApp intake, FAQs, and consultation booking for service businesses.',
        url: 'https://beelio.tech/growth',
        provider: {
          '@type': 'Organization',
          name: 'Beelio Technologies',
          url: 'https://beelio.tech',
        },
        areaServed: 'Uganda',
      },
    },
  ],
};
