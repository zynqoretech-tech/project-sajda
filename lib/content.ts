export type Language = 'en' | 'ar';

export interface Content {
  header: {
    about: string;
    contact: string;
    visualizer: string;
    products: string;
    segments: string;
    inspiration: string;
    sustainability: string;
    installation: string;
    downloads: string;
    finder: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  about: {
    title: string;
    description: string;
    cta: string;
  };
  products: {
    title: string;
    items: { title: string; image: string }[];
  };
  features: {
    sustainability: string;
    euroshop: string;
    visualizer: string;
    portfolio: string;
    furniture: string;
    fastFlooring: string;
    colourFinder: string;
    archIdea: string;
  };
  roles: {
    architect: string;
    installer: string;
    manager: string;
    cta: string;
  };
  footer: {
    address: string;
    phone: string;
    sales: string;
    tagline: string;
  };
}

export const content: Record<Language, Content> = {
  en: {
    header: {
      about: 'ABOUT US',
      contact: 'CONTACT',
      visualizer: 'FLOORVISUALIZER',
      products: 'Products',
      segments: 'Segments',
      inspiration: 'Inspiration & References',
      sustainability: 'Sustainability',
      installation: 'Installation & Floorcare',
      downloads: 'Downloads',
      finder: 'Product finder',
    },
    hero: {
      title: 'YOU ARE CURRENTLY VISITING THE INTERNATIONAL WEBSITE',
      subtitle:
        'Please click this link to go to your local Forbo Flooring Systems website',
      cta: 'Go to local site',
    },
    about: {
      title: 'International',
      description:
        'With over 150 years of experience Forbo Flooring Systems is a trusted and global supplier of high-quality floor coverings such as linoleum, LVT, carpet tiles, vinyl & entrance flooring. We offer total flooring solutions and focus on sustainable flooring, functionality & design.',
      cta: 'Explore our floor coverings',
    },
    products: {
      title: 'Explore our floor coverings',
      items: [
        {
          title: 'Carpet - Greek Key',
          image: '/images/product-carpet-greek-key.jpeg',
        },
        {
          title: 'Carpet Rolls',
          image: '/images/product-rolls-colorful.jpeg',
        },
        {
          title: 'Oriental Carpet - Classic',
          image: '/images/product-oriental-carpet-beige.jpeg',
        },
        {
          title: 'Oriental Carpet - Traditional',
          image: '/images/product-oriental-carpet-red.jpeg',
        },
        {
          title: 'Herringbone Carpet',
          image: '/images/product-herringbone-factory.jpeg',
        },
        {
          title: 'Entrance Flooring',
          image: '/images/product-entrance-mat.jpeg',
        },
      ],
    },
    features: {
      sustainability: 'Read our 2024 Sustainability Report',
      euroshop: 'Euroshop 2026 - Meet our expert team',
      visualizer: 'Visualise your floor',
      portfolio: 'Product portfolio 2025',
      furniture: 'Furniture Linoleum - Discover our colours',
      fastFlooring: 'Learn more about Fast Flooring',
      colourFinder: 'Create a mood board',
      archIdea: 'ArchIdea 72 - Interview architect Lina Ghotmeh',
    },
    roles: {
      architect: 'ARCHITECT/DESIGNER?',
      installer: 'FLOORING INSTALLER?',
      manager: 'PROJECT MANAGER?',
      cta: 'Start your journey here!',
    },
    footer: {
      address:
        'Forbo Flooring Industrieweg 12 1566 JP Assendelft The Netherlands',
      phone: 'Phone: +31 75 6477477',
      sales: 'Find contact in your area',
      tagline: 'creating better environments',
    },
  },
  ar: {
    header: {
      about: 'معلومات عنا',
      contact: 'اتصل بنا',
      visualizer: 'متخيل الأرضيات',
      products: 'المنتجات',
      segments: 'القطاعات',
      inspiration: 'الإلهام والمراجع',
      sustainability: 'الاستدامة',
      installation: 'التركيب والعناية',
      downloads: 'تنزيلات',
      finder: 'الباحث عن المنتجات',
    },
    hero: {
      title: 'أنت تزور حاليًا الموقع الدولي',
      subtitle:
        'يرجى النقر على هذا الرابط للذهاب إلى موقع فوربو لأنظمة الأرضيات المحلي الخاص بك',
      cta: 'الذهاب للموقع المحلي',
    },
    about: {
      title: 'دولي',
      description:
        'مع أكثر من 150 عامًا من الخبرة، تعد فوربو لأنظمة الأرضيات موردًا عالميًا موثوقًا لأغطية الأرضيات عالية الجودة مثل المشمع، وبلاط الفينيل الفاخر، وبلاط السجاد، والفينيل، وأرضيات المداخل. نحن نقدم حلول أرضيات شاملة ونركز على الأرضيات المستدامة والوظائف والتصميم.',
      cta: 'استكشف أغطية الأرضيات لدينا',
    },
    products: {
      title: 'استكشف أغطية الأرضيات لدينا',
      items: [
        {
          title: 'سجاد - مفتاح يوناني',
          image: '/images/product-carpet-greek-key.jpeg',
        },
        {
          title: 'لفات السجاد',
          image: '/images/product-rolls-colorful.jpeg',
        },
        {
          title: 'سجاد شرقي - كلاسيك',
          image: '/images/product-oriental-carpet-beige.jpeg',
        },
        {
          title: 'سجاد شرقي - تقليدي',
          image: '/images/product-oriental-carpet-red.jpeg',
        },
        {
          title: 'سجاد متعرج',
          image: '/images/product-herringbone-factory.jpeg',
        },
        {
          title: 'أرضيات المداخل',
          image: '/images/product-entrance-mat.jpeg',
        },
      ],
    },
    features: {
      sustainability: 'اقرأ تقرير الاستدامة لعام 2024',
      euroshop: 'يوروشوب 2026 - قابل فريق الخبراء لدينا',
      visualizer: 'تخيل أرضيتك',
      portfolio: 'محفظة المنتجات 2025',
      furniture: 'مشمع الأثاث - اكتشف ألواننا',
      fastFlooring: 'تعرف على المزيد حول الأرضيات السريعة',
      colourFinder: 'أنشئ لوحة مزاج',
      archIdea: 'أركيديا 72 - مقابلة مع المهندسة المعمارية لينا غطمة',
    },
    roles: {
      architect: 'مهندس معماري / مصمم؟',
      installer: 'مركب أرضيات؟',
      manager: 'مدير مشروع؟',
      cta: 'ابدأ رحلتك هنا!',
    },
    footer: {
      address: 'فوربو للأرضيات Industrieweg 12 1566 JP Assendelft هولندا',
      phone: 'هاتف: +31 75 6477477',
      sales: 'ابحث عن جهة اتصال في منطقتك',
      tagline: 'خلق بيئات أفضل',
    },
  },
};
