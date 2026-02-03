// Complete content structure for the educational platform

export const SECTIONS = {
  electricity: {
    id: 'electricity',
    name: 'electricity',
    title: 'الكهربية',
    description: 'دراسة شاملة لقوانين الكهربية والتيار الكهربائي',
    price: 250, // EGP
    chapters: [
      {
        id: 'electricity-1',
        name: 'الشحنات الكهربائية',
        description: 'مقدمة في الشحنات الكهربائية والقوى الكهربية',
        order: 1
      },
      {
        id: 'electricity-2',
        name: 'الجهد الكهربائي',
        description: 'فهم الجهد الكهربائي والفرق الجهدي',
        order: 2
      },
      {
        id: 'electricity-3',
        name: 'التيار الكهربائي',
        description: 'التيار الكهربائي وحركة الإلكترونات',
        order: 3
      },
      {
        id: 'electricity-4',
        name: 'الدوائر الكهربائية',
        description: 'تحليل الدوائر الكهربائية والمقاومة',
        order: 4
      }
    ]
  },
  'modern-physics': {
    id: 'modern-physics',
    name: 'modern-physics',
    title: 'الفيزياء الحديثة',
    description: 'استكشاف مفاهيم الفيزياء الحديثة والذرة والنواة',
    price: 250, // EGP
    chapters: [
      {
        id: 'modern-1',
        name: 'الضوء والإشعاع',
        description: 'خصائص الضوء والإشعاع الكهرومغناطيسي',
        order: 1
      },
      {
        id: 'modern-2',
        name: 'الذرة والنموذج الذري',
        description: 'تطور نماذج الذرة من رذرفورد إلى بور',
        order: 2
      },
      {
        id: 'modern-3',
        name: 'النشاط الإشعاعي',
        description: 'النشاط الإشعاعي والتحلل النووي',
        order: 3
      },
      {
        id: 'modern-4',
        name: 'الطاقة والكتلة',
        description: 'معادلة أينشتاين والطاقة النووية',
        order: 4
      }
    ]
  }
};

export const VIDEO_DATABASE = [
  // Electricity Section Videos
  {
    id: 'elec-1-1',
    title: 'أنواع الشحنات الكهربائية',
    description: 'شرح الشحنات الموجبة والسالبة وقوانين التأثير',
    section: 'electricity',
    chapter: 'electricity-1',
    duration: 1200,
    thumbnail: '/assets/videos/thumbnails/elec-1-1.jpg'
  },
  {
    id: 'elec-1-2',
    title: 'قانون كولوم',
    description: 'دراسة قانون كولوم والقوة الكهربائية بين الشحنات',
    section: 'electricity',
    chapter: 'electricity-1',
    duration: 1500,
    thumbnail: '/assets/videos/thumbnails/elec-1-2.jpg'
  },
  {
    id: 'elec-1-3',
    title: 'المجال الكهربائي',
    description: 'مفهوم المجال الكهربائي وخطوطه',
    section: 'electricity',
    chapter: 'electricity-1',
    duration: 1400,
    thumbnail: '/assets/videos/thumbnails/elec-1-3.jpg'
  },
  {
    id: 'elec-2-1',
    title: 'الجهد الكهربائي (الجزء الأول)',
    description: 'تعريف الجهد الكهربائي والفرق الجهدي',
    section: 'electricity',
    chapter: 'electricity-2',
    duration: 1300,
    thumbnail: '/assets/videos/thumbnails/elec-2-1.jpg'
  },
  {
    id: 'elec-2-2',
    title: 'الجهد الكهربائي (الجزء الثاني)',
    description: 'تطبيقات على حسابات الجهد',
    section: 'electricity',
    chapter: 'electricity-2',
    duration: 1600,
    thumbnail: '/assets/videos/thumbnails/elec-2-2.jpg'
  },
  {
    id: 'elec-3-1',
    title: 'التيار الكهربائي وقانون أوم',
    description: 'التيار الكهربائي وعلاقته بالجهد والمقاومة',
    section: 'electricity',
    chapter: 'electricity-3',
    duration: 1400,
    thumbnail: '/assets/videos/thumbnails/elec-3-1.jpg'
  },
  {
    id: 'elec-3-2',
    title: 'المقاومة الكهربائية',
    description: 'خصائص المقاومة الكهربائية والعوامل المؤثرة عليها',
    section: 'electricity',
    chapter: 'electricity-3',
    duration: 1200,
    thumbnail: '/assets/videos/thumbnails/elec-3-2.jpg'
  },
  {
    id: 'elec-4-1',
    title: 'الدوائر الكهربائية البسيطة',
    description: 'تحليل الدوائر على التوالي والتوازي',
    section: 'electricity',
    chapter: 'electricity-4',
    duration: 1500,
    thumbnail: '/assets/videos/thumbnails/elec-4-1.jpg'
  },
  {
    id: 'elec-4-2',
    title: 'قوانين كيرشوف',
    description: 'تطبيق قوانين كيرشوف في تحليل الدوائر',
    section: 'electricity',
    chapter: 'electricity-4',
    duration: 1700,
    thumbnail: '/assets/videos/thumbnails/elec-4-2.jpg'
  },
  
  // Modern Physics Section Videos
  {
    id: 'modern-1-1',
    title: 'طبيعة الضوء',
    description: 'النموذج الموجي والجسيمي للضوء',
    section: 'modern',
    chapter: 'modern-1',
    duration: 1400,
    thumbnail: '/assets/videos/thumbnails/modern-1-1.jpg'
  },
  {
    id: 'modern-1-2',
    title: 'الطيف الكهرومغناطيسي',
    description: 'أنواع الإشعاع والموجات الكهرومغناطيسية',
    section: 'modern',
    chapter: 'modern-1',
    duration: 1500,
    thumbnail: '/assets/videos/thumbnails/modern-1-2.jpg'
  },
  {
    id: 'modern-2-1',
    title: 'نماذج الذرة التاريخية',
    description: 'تطور نماذج الذرة من تومسون إلى رذرفورد',
    section: 'modern',
    chapter: 'modern-2',
    duration: 1600,
    thumbnail: '/assets/videos/thumbnails/modern-2-1.jpg'
  },
  {
    id: 'modern-2-2',
    title: 'نموذج بور للذرة',
    description: 'نموذج بور والمدارات الإلكترونية',
    section: 'modern',
    chapter: 'modern-2',
    duration: 1400,
    thumbnail: '/assets/videos/thumbnails/modern-2-2.jpg'
  },
  {
    id: 'modern-3-1',
    title: 'النشاط الإشعاعي',
    description: 'أنواع النشاط الإشعاعي وقانون الاضمحلال',
    section: 'modern',
    chapter: 'modern-3',
    duration: 1500,
    thumbnail: '/assets/videos/thumbnails/modern-3-1.jpg'
  },
  {
    id: 'modern-3-2',
    title: 'سلاسل الاضمحلال',
    description: 'تسلسل التفاعلات النووية والعمر النصفي',
    section: 'modern',
    chapter: 'modern-3',
    duration: 1600,
    thumbnail: '/assets/videos/thumbnails/modern-3-2.jpg'
  },
  {
    id: 'modern-4-1',
    title: 'معادلة أينشتاين',
    description: 'الطاقة والكتلة والتكافؤ بينهما',
    section: 'modern',
    chapter: 'modern-4',
    duration: 1300,
    thumbnail: '/assets/videos/thumbnails/modern-4-1.jpg'
  },
  {
    id: 'modern-4-2',
    title: 'الطاقة النووية',
    description: 'الانشطار والاندماج النووي وتطبيقاتهما',
    section: 'modern',
    chapter: 'modern-4',
    duration: 1700,
    thumbnail: '/assets/videos/thumbnails/modern-4-2.jpg'
  }
];
