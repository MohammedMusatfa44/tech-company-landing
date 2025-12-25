export const locales = ['en', 'ar'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const messages = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      reviews: 'Reviews',
      team: 'Team',
      contact: 'Contact',
    },
    hero: {
      title: 'Innovative Tech Solutions for a Better Future',
      subtitle: 'Transforming businesses through cutting-edge technology and innovative solutions',
      cta: 'Learn More',
    },
    about: {
      title: 'About Us',
      subtitle: 'We are a leading provider of innovative solutions for businesses.',
      description: 'With years of experience in the technology industry, we specialize in delivering cutting-edge solutions that drive growth and success. Our team of experts is dedicated to helping businesses transform their operations through innovative technology.',
      features: {
        expertTeam: {
          title: 'Expert Team',
          description: 'Experienced professionals dedicated to your success',
        },
        focusedSolutions: {
          title: 'Focused Solutions',
          description: 'Tailored solutions that address your specific needs',
        },
        provenTrack: {
          title: 'Proven Track Record',
          description: 'Years of successful projects and satisfied clients',
        },
      },
    },
    services: {
      title: 'Our Services',
      subtitle: 'Comprehensive solutions for your business needs',
      webDev: {
        title: 'Web Development',
        description: 'Custom web applications built with modern technologies and best practices.',
      },
      mobile: {
        title: 'Mobile Apps',
        description: 'Native and cross-platform mobile applications for iOS and Android.',
      },
      analytics: {
        title: 'Data Analytics',
        description: 'Transform your data into actionable insights with advanced analytics.',
      },
    },
    reviews: {
      title: 'Client Reviews',
      subtitle: 'What our clients say about us',
      testimonials: [
        {
          quote: 'Outstanding service and exceptional results. The team delivered exactly what we needed and more.',
          author: 'Hassan Al-Salehi',
          role: 'CEO, TechCorp',
        },
        {
          quote: 'Exceptional service and innovative solutions. They transformed our business operations completely.',
          author: 'Sarah Johnson',
          role: 'CTO, InnovateTech',
        },
        {
          quote: 'Professional team with deep expertise. Highly recommend their services for any tech project.',
          author: 'Ahmed Mohammed',
          role: 'Founder, StartupHub',
        },
      ],
    },
    team: {
      title: 'Our Team',
      subtitle: 'Meet the experts behind our success',
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Get in touch with our team',
      getInTouch: 'Get in Touch',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
    },
    footer: {
      quickLinks: 'Quick Links',
      contact: 'Contact',
      copyright: '© 2027 Our Company. All rights reserved.',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عنا',
      services: 'خدماتنا',
      reviews: 'شهادات',
      team: 'فريقنا',
      contact: 'اتصل بنا',
    },
    hero: {
      title: 'حلول تقنية مبتكرة لمستقبل أفضل',
      subtitle: 'تحويل الأعمال من خلال التكنولوجيا المتطورة والحلول المبتكرة',
      cta: 'اعرف المزيد',
    },
    about: {
      title: 'من نحن',
      subtitle: 'نحن مزود رائد للحلول المبتكرة للشركات.',
      description: 'مع سنوات من الخبرة في صناعة التكنولوجيا، نتخصص في تقديم حلول متطورة تدفع النمو والنجاح. فريقنا من الخبراء ملتزم بمساعدة الشركات على تحويل عملياتها من خلال التكنولوجيا المبتكرة.',
      features: {
        expertTeam: {
          title: 'فريق خبير',
          description: 'محترفون ذوو خبرة ملتزمون بنجاحك',
        },
        focusedSolutions: {
          title: 'حلول مركزة',
          description: 'حلول مخصصة تلبي احتياجاتك المحددة',
        },
        provenTrack: {
          title: 'سجل حافل',
          description: 'سنوات من المشاريع الناجحة والعملاء الراضين',
        },
      },
    },
    services: {
      title: 'خدماتنا',
      subtitle: 'حلول شاملة لاحتياجات عملك',
      webDev: {
        title: 'تطوير الويب',
        description: 'تطبيقات ويب مخصصة مبنية بتقنيات حديثة وأفضل الممارسات.',
      },
      mobile: {
        title: 'تطبيقات الجوال',
        description: 'تطبيقات جوال أصلية ومتعددة المنصات لنظامي iOS و Android.',
      },
      analytics: {
        title: 'تحليل البيانات',
        description: 'حول بياناتك إلى رؤى قابلة للتنفيذ من خلال التحليلات المتقدمة.',
      },
    },
    reviews: {
      title: 'آراء العملاء',
      subtitle: 'ماذا يقول عملاؤنا عنا',
      testimonials: [
        {
          quote: 'خدمة متميزة ونتائج استثنائية. قدم الفريق بالضبط ما نحتاجه وأكثر.',
          author: 'حسن الصالح',
          role: 'الرئيس التنفيذي، تك كورب',
        },
        {
          quote: 'خدمة استثنائية وحلول مبتكرة. لقد حولوا عمليات أعمالنا بالكامل.',
          author: 'سارة جونسون',
          role: 'الرئيس التقني، إنوفيت تك',
        },
        {
          quote: 'فريق محترف بخبرة عميقة. أنصح بشدة بخدماتهم لأي مشروع تقني.',
          author: 'أحمد محمد',
          role: 'المؤسس، ستارت أب هب',
        },
      ],
    },
    team: {
      title: 'فريقنا',
      subtitle: 'تعرف على الخبراء وراء نجاحنا',
    },
    contact: {
      title: 'اتصل بنا',
      subtitle: 'تواصل مع فريقنا',
      getInTouch: 'تواصل معنا',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      message: 'الرسالة',
      send: 'إرسال الرسالة',
    },
    footer: {
      quickLinks: 'روابط سريعة',
      contact: 'اتصل بنا',
      copyright: '© 2027 شركتنا. جميع الحقوق محفوظة.',
    },
  },
} as const

export function getMessages(locale: Locale) {
  return messages[locale]
}

