/**
 * Al Marjan For Agricultural Produce Export
 * Editable Product Catalog Data
 *
 * To add, edit, or remove products:
 * Simply update the objects in `window.ALMARJAN_PRODUCTS`.
 * No rebuild or layout changes required.
 *
 * Categories: 'fruits' | 'vegetables'
 * Set `seasonal: true` to include the product in the "Seasonal Produce" filter.
 */

window.ALMARJAN_PRODUCTS = [
  // ── FRUITS ──────────────────────────────────────────────────
  {
    id: 'oranges',
    category: 'fruits',
    seasonal: true,
    image: 'assets/products/oranges.jpg',
    name: {
      ar: 'البرتقال',
      en: 'Oranges'
    },
    shortDesc: {
      ar: 'برتقال طازج مختار بعناية بنكهة غنية وجودة مناسبة لمتطلبات الأسواق المحلية والعالمية.',
      en: 'Carefully selected fresh oranges with rich flavor and quality suited to local and international markets.'
    },
    description: {
      ar: 'نعمل على توفير البرتقال الطازج المختار من مصادر زراعية موثوقة، مع الاهتمام بمراحل الفحص والفرز والتجهيز للحفاظ على النضارة والمظهر وجودة الوصول إلى العملاء.',
      en: 'We supply fresh oranges selected from reliable agricultural sources, with attentive inspection, sorting, and preparation to preserve freshness, appearance, and quality upon delivery.'
    },
    varieties: {
      ar: 'تتوفر الأصناف حسب الموسم وحجم الطلب — يُرجى التواصل لمناقشة الأصناف المتاحة حالياً.',
      en: 'Varieties depend on the season and order requirements — please contact us to discuss currently available varieties.'
    },
    packaging: {
      ar: 'خيارات تعبئة وتغليف مرنة تُحدد وفق متطلبات العميل والسوق المستهدف.',
      en: 'Flexible packaging options tailored to buyer requirements and destination market needs.'
    },
    specifications: {
      ar: 'يتم الاتفاق على الأحجام والدرجات ومعايير الفرز عند تقديم طلب الاستفسار.',
      en: 'Sizes, grades, and sorting preferences are confirmed upon business inquiry.'
    },
    availability: {
      ar: 'متاح موسمياً — يُرجى الاستفسار عن التوفر الحالي.',
      en: 'Seasonally available — please inquire for current availability.'
    }
  },
  {
    id: 'mandarins',
    category: 'fruits',
    seasonal: true,
    image: 'assets/products/mandarins.jpg',
    name: {
      ar: 'اليوسفي',
      en: 'Mandarins'
    },
    shortDesc: {
      ar: 'يوسفي طازج سهل التقشير بنكهة عطرية متوازنة وجودة منتقاة بعناية للتصدير.',
      en: 'Fresh, easy-peel mandarins with balanced aromatic flavor, carefully selected for export.'
    },
    description: {
      ar: 'يُفرز اليوسفي بعناية للحفاظ على سلامة القشرة والنضارة الطبيعية، ويُجهز للتوريد وفق اشتراطات التعبئة التي تناسب المستوردين والموزعين.',
      en: 'Our mandarins are carefully sorted to preserve peel integrity and natural freshness, prepared according to packaging requirements suited for importers and distributors.'
    },
    varieties: {
      ar: 'تتوفر الأصناف حسب الموسم — تواصل معنا للحصول على تفاصيل التشكيلة المتاحة.',
      en: 'Varieties depend on the season — contact us for details on the available selection.'
    },
    packaging: {
      ar: 'تُحدد خيارات التعبئة حسب رغبة العميل واحتياجات الشحن.',
      en: 'Packaging options are determined according to buyer preferences and shipping requirements.'
    },
    specifications: {
      ar: 'المواصفات والمقاسات تُراجع وتُعتمد مباشرةً مع فريق المبيعات والتصدير.',
      en: 'Specifications and sizing are reviewed and confirmed directly with our export team.'
    },
    availability: {
      ar: 'متاح موسمياً — يُرجى الاستفسار عن التوفر الحالي.',
      en: 'Seasonally available — please inquire for current availability.'
    }
  },
  {
    id: 'grapes',
    category: 'fruits',
    seasonal: true,
    image: 'assets/products/grapes.jpg',
    name: {
      ar: 'العنب',
      en: 'Grapes'
    },
    shortDesc: {
      ar: 'عناقيد عنب طازجة ذات مظهر متجانس وحلاوة طبيعية مناسبة للتوريد التجاري.',
      en: 'Fresh grape clusters with uniform appearance and natural sweetness for commercial supply.'
    },
    description: {
      ar: 'نهتم بانتقاء العنب في التوقيت المناسب ومعاملته بحرص شديد خلال مراحل الفحص والفرز والتعبئة للحفاظ على نضارة العناقيد وجودتها.',
      en: 'We focus on selecting grapes at peak freshness and handling them gently through inspection, sorting, and packing to preserve cluster quality.'
    },
    varieties: {
      ar: 'تتوفر أصناف متعددة حسب الموسم — يُرجى التواصل للاطلاع على المتاح حالياً.',
      en: 'Multiple varieties available seasonally — please contact us for current options.'
    },
    packaging: {
      ar: 'تعبئة وتغليف مصممان لحماية الثمار وتلبية متطلبات العملاء.',
      en: 'Protective packaging solutions designed to safeguard fruit integrity and meet buyer needs.'
    },
    specifications: {
      ar: 'تفاصيل الفرز والتعبئة متاحة عند الطلب ضمن عرض الاستفسار.',
      en: 'Sorting and packing details are provided upon request with your inquiry.'
    },
    availability: {
      ar: 'متاح موسمياً — يُرجى الاستفسار عن التوفر الحالي.',
      en: 'Seasonally available — please inquire for current availability.'
    }
  },
  {
    id: 'strawberries',
    category: 'fruits',
    seasonal: true,
    image: 'assets/products/strawberries.jpg',
    name: {
      ar: 'الفراولة',
      en: 'Strawberries'
    },
    shortDesc: {
      ar: 'فراولة طازجة بلون جذاب ونكهة طبيعية مميزة، مجهزة بعناية فائقة للحفاظ على نضارتها.',
      en: 'Fresh strawberries with vibrant color and natural flavor, carefully handled to preserve freshness.'
    },
    description: {
      ar: 'تُختار الفراولة بعناية وتُفحص حبة بحبة خلال التجهيز والتعبئة لضمان الحفاظ على قوامها ونضارتها وملاءمتها لاحتياجات الأسواق والمستوردين.',
      en: 'Strawberries are carefully selected and inspected during preparation and packing to maintain firmness, freshness, and suitability for wholesale markets.'
    },
    varieties: {
      ar: 'تتوفر الأصناف وفق الموسم الزراعي — يُرجى التواصل للاستفسار.',
      en: 'Varieties vary by agricultural season — please reach out to inquire.'
    },
    packaging: {
      ar: 'خيارات تعبئة مناسبة للمنتجات الحساسة وتُحدد حسب طلب العميل.',
      en: 'Handling-friendly packaging tailored to delicate fruit and buyer preferences.'
    },
    specifications: {
      ar: 'تُحدد المعايير الفنية عند مناقشة تفاصيل الطلب مع العميل.',
      en: 'Technical details are agreed upon when discussing order requirements.'
    },
    availability: {
      ar: 'متاح موسمياً — يُرجى الاستفسار عن التوفر الحالي.',
      en: 'Seasonally available — please inquire for current availability.'
    }
  },
  {
    id: 'mangoes',
    category: 'fruits',
    seasonal: true,
    image: 'assets/products/mangoes.jpg',
    name: {
      ar: 'المانجو',
      en: 'Mangoes'
    },
    shortDesc: {
      ar: 'مانجو طازجة غنية بالعطر والمذاق الاستوائي، مختارة بعناية لأسواق التصدير.',
      en: 'Fresh mangoes rich in aroma and tropical flavor, thoughtfully selected for export markets.'
    },
    description: {
      ar: 'تُنتقى ثمار المانجو بعناية وفق درجة النضج المطلوبة للتوريد، مع فرز دقيق وتغليف يحافظ على المظهر والجودة أثناء النقل والتوزيع.',
      en: 'Mangoes are carefully selected according to the desired maturity stage for supply, with meticulous sorting and packing that protects quality in transit.'
    },
    varieties: {
      ar: 'تتوفر الأصناف بحسب الموسم — يُرجى التواصل لمعرفة الأصناف المتاحة.',
      en: 'Varieties depend on the season — please contact us for available selections.'
    },
    packaging: {
      ar: 'تجهيز وتعبئة وفق متطلبات العميل واحتياجات السوق.',
      en: 'Preparation and packaging adapted to customer and market needs.'
    },
    specifications: {
      ar: 'يتم تزويد العميل بجميع التفاصيل المطلوبة عند الاستفسار التجاري.',
      en: 'Full details are shared directly upon receiving a business inquiry.'
    },
    availability: {
      ar: 'متاح موسمياً — يُرجى الاستفسار عن التوفر الحالي.',
      en: 'Seasonally available — please inquire for current availability.'
    }
  },
  {
    id: 'pomegranates',
    category: 'fruits',
    seasonal: true,
    image: 'assets/products/pomegranates.jpg',
    name: {
      ar: 'الرمان',
      en: 'Pomegranates'
    },
    shortDesc: {
      ar: 'رمان طازج بقشرة متماسكة وحبوب غنية باللون والمذاق، مثالي للمستوردين والموزعين.',
      en: 'Fresh pomegranates with firm rinds and rich ruby arils, ideal for importers and distributors.'
    },
    description: {
      ar: 'يخضع الرمان لفحص دقيق للتأكد من سلامة القشرة وجودة الثمرة، ويُجهز بعناية وتعبئة متناسبة مع متطلبات الشحن والتوزيع الدولي.',
      en: 'Pomegranates undergo careful visual inspection to confirm rind quality, followed by attentive sorting and packing suited for export logistics.'
    },
    varieties: {
      ar: 'تتوفر الأصناف حسب الموسم — تواصل معنا للتعرف على المتاح حالياً.',
      en: 'Varieties vary by season — contact us to learn what is currently available.'
    },
    packaging: {
      ar: 'خيارات تعبئة مرنة تُحدد وفق احتياجات العميل.',
      en: 'Flexible packaging options determined by buyer needs.'
    },
    specifications: {
      ar: 'الأوزان والمقاسات وتفاصيل الفرز متاحة عند التواصل المباشر.',
      en: 'Sizing, weights, and sorting details are available upon direct inquiry.'
    },
    availability: {
      ar: 'متاح موسمياً — يُرجى الاستفسار عن التوفر الحالي.',
      en: 'Seasonally available — please inquire for current availability.'
    }
  },
  {
    id: 'lemons',
    category: 'fruits',
    seasonal: false,
    image: 'assets/products/lemons.jpg',
    name: {
      ar: 'الليمون',
      en: 'Lemons'
    },
    shortDesc: {
      ar: 'ليمون طازج بعصارة عالية ورائحة منعشة وجودة متناسقة مناسبة للتوريد التجاري.',
      en: 'Fresh lemons with bright aroma and consistent quality suited for commercial supply.'
    },
    description: {
      ar: 'نحرص على اختيار ثمار الليمون المتماسكة والغنية بالعصارة مع فرزها وتجهيزها بما يتناسب مع متطلبات العملاء والأسواق.',
      en: 'We select firm, aromatic lemons and handle sorting and preparation in alignment with buyer and market expectations.'
    },
    varieties: {
      ar: 'تتوفر الأصناف حسب الموسم وحجم الطلب — يُرجى التواصل للتفاصيل.',
      en: 'Varieties depend on season and order volume — please contact us for details.'
    },
    packaging: {
      ar: 'خيارات تعبئة مناسبة للتداول التجاري والتصدير حسب طلب العميل.',
      en: 'Export-ready packaging options configured to buyer specifications.'
    },
    specifications: {
      ar: 'المواصفات الدقيقة تُؤكد عند إرسال طلب الاستفسار.',
      en: 'Exact specifications are confirmed upon receiving your inquiry.'
    },
    availability: {
      ar: 'التوفر حسب الموسم — يُرجى الاستفسار عند الطلب.',
      en: 'Availability by season — please inquire upon request.'
    }
  },
  {
    id: 'watermelon',
    category: 'fruits',
    seasonal: true,
    image: 'assets/products/watermelon.jpg',
    name: {
      ar: 'البطيخ',
      en: 'Watermelon'
    },
    shortDesc: {
      ar: 'بطيخ طازج بحلاوة طبيعية ومذاق منعش، يُنتقى بعناية لتلبية احتياجات الأسواق.',
      en: 'Fresh watermelon with natural sweetness and crisp refreshment, selected for wholesale markets.'
    },
    description: {
      ar: 'يتم اختيار ثمار البطيخ وفحصها بعناية قبل التجهيز والشحن لضمان تقديم منتج طازج يلبي تطلعات العملاء في الأسواق المحلية والدولية.',
      en: 'Watermelons are carefully selected and inspected prior to preparation and dispatch to deliver fresh produce meeting client expectations.'
    },
    varieties: {
      ar: 'تتوفر الأصناف وفق الموسم — يُرجى التواصل معنا لمزيد من التفاصيل.',
      en: 'Varieties vary seasonally — please contact us for further details.'
    },
    packaging: {
      ar: 'حلول تعبئة ونقل تُحدد حسب متطلبات العميل ووجهة التوريد.',
      en: 'Packing and transport arrangements tailored to buyer and destination needs.'
    },
    specifications: {
      ar: 'تفاصيل الأحجام والتجهيز متاحة عند الاستفسار.',
      en: 'Sizing and preparation details are provided upon inquiry.'
    },
    availability: {
      ar: 'متاح موسمياً — يُرجى الاستفسار عن التوفر الحالي.',
      en: 'Seasonally available — please inquire for current availability.'
    }
  },

  // ── VEGETABLES ──────────────────────────────────────────────
  {
    id: 'tomatoes',
    category: 'vegetables',
    seasonal: false,
    image: 'assets/products/tomatoes.jpg',
    name: {
      ar: 'الطماطم',
      en: 'Tomatoes'
    },
    shortDesc: {
      ar: 'طماطم طازجة بلون أحمر زاهٍ وقوام متماسك، مختارة ومفرزة بعناية للتوريد التجاري.',
      en: 'Fresh, vibrant red tomatoes with firm texture, carefully sorted for commercial supply.'
    },
    description: {
      ar: 'نعمل على توفير الطماطم الطازجة وفق معايير دقيقة للفرز والتجهيز، مع الحفاظ على النضارة والمظهر الطبيعي المناسب للأسواق والمستوردين.',
      en: 'We provide fresh tomatoes prepared through attentive sorting and handling to preserve natural freshness and presentation for wholesale buyers.'
    },
    varieties: {
      ar: 'تتوفر أصناف مختلفة حسب الطلب والموسم — يُرجى التواصل معنا.',
      en: 'Different varieties available depending on demand and season — please inquire.'
    },
    packaging: {
      ar: 'تعبئة وتغليف مرنان بما يتناسب مع متطلبات العميل.',
      en: 'Flexible packaging options suited to buyer specifications.'
    },
    specifications: {
      ar: 'تُناقش درجات الفرز والتجهيز مباشرةً مع فريقنا عند الاستفسار.',
      en: 'Sorting grades and preparation details are confirmed directly upon inquiry.'
    },
    availability: {
      ar: 'التوفر حسب الموسم والطلب — يُرجى التواصل للتأكيد.',
      en: 'Availability by season and demand — please contact us to confirm.'
    }
  },
  {
    id: 'potatoes',
    category: 'vegetables',
    seasonal: false,
    image: 'assets/products/potatoes.jpg',
    name: {
      ar: 'البطاطس',
      en: 'Potatoes'
    },
    shortDesc: {
      ar: 'بطاطس طازجة منتقاة بعناية ذات مظهر نظيف وقوام مناسب لمتطلبات الأسواق التجارية.',
      en: 'Carefully selected fresh potatoes with clean appearance and consistent texture for global trade.'
    },
    description: {
      ar: 'تخضع البطاطس لمراحل الفحص والفرز والتجهيز للحفاظ على جودتها ومناسبتها للتعبئة والشحن بما يخدم المستوردين والموزعين.',
      en: 'Our potatoes pass through attentive inspection, sorting, and preparation to maintain quality for packing and commercial distribution.'
    },
    varieties: {
      ar: 'تتوفر الأصناف حسب الموسم — يُرجى الاستفسار عن الأصناف الحالية.',
      en: 'Varieties depend on the season — please inquire about current selections.'
    },
    packaging: {
      ar: 'خيارات تعبئة مرنة تُحدد وفق رغبة العميل واحتياجات السوق.',
      en: 'Flexible packing formats tailored to buyer and market requirements.'
    },
    specifications: {
      ar: 'تُحدد المقاسات والمواصفات عند التواصل معنا وتقديم الاستفسار.',
      en: 'Sizes and specifications are confirmed upon direct business inquiry.'
    },
    availability: {
      ar: 'التوفر حسب الموسم — يُرجى الاستفسار عن الجاهزية الحالية.',
      en: 'Seasonal availability — please inquire regarding current readiness.'
    }
  },
  {
    id: 'onions',
    category: 'vegetables',
    seasonal: false,
    image: 'assets/products/onions.jpg',
    name: {
      ar: 'البصل',
      en: 'Onions'
    },
    shortDesc: {
      ar: 'بصل طازج بقشرة خارجية متماسكة ونكهة طبيعية قوية، مجهز بعناية للتوريد.',
      en: 'Fresh onions with firm papery skins and rich natural flavor, prepared for export supply.'
    },
    description: {
      ar: 'نحرص على اختيار البصل الجاف السليم وفرزه بعناية وتجهيزه في تعبئة مناسبة للحفاظ على جودته خلال التداول والتوريد.',
      en: 'We select sound, well-cured onions and sort and pack them carefully to preserve quality throughout handling and supply.'
    },
    varieties: {
      ar: 'يتوفر البصل الذهبي والأحمر وغيرهما حسب الموسم — يُرجى التواصل.',
      en: 'Golden, red, and other varieties available seasonally — please inquire.'
    },
    packaging: {
      ar: 'تعبئة وتغليف مرنان وفق متطلبات العملاء.',
      en: 'Adaptable packaging tailored to customer preferences.'
    },
    specifications: {
      ar: 'تُقدم تفاصيل الأحجام والفرز عند إرسال طلب الاستفسار.',
      en: 'Sizing and sorting details are provided upon submitting an inquiry.'
    },
    availability: {
      ar: 'التوفر حسب الموسم — يُرجى الاستفسار للتأكيد.',
      en: 'Availability by season — please inquire to confirm.'
    }
  },
  {
    id: 'garlic',
    category: 'vegetables',
    seasonal: true,
    image: 'assets/products/garlic.jpg',
    name: {
      ar: 'الثوم',
      en: 'Garlic'
    },
    shortDesc: {
      ar: 'ثوم طازج برؤوس متماسكة ونكهة عطرية مركزة، مختار بعناية لمتطلبات التجارة الدولية.',
      en: 'Fresh garlic with tight, well-formed bulbs and concentrated aroma, curated for trade.'
    },
    description: {
      ar: 'يتم انتقاء الثوم وفحصه وفرزه بعناية فائقة لتقديم منتج متجانس يلبي احتياجات المستوردين والموزعين وتجار الجملة.',
      en: 'Garlic is carefully chosen, inspected, and sorted to deliver uniform quality suited to importers, distributors, and wholesalers.'
    },
    varieties: {
      ar: 'تتوفر الأصناف حسب الموسم — يُرجى التواصل لمعرفة التفاصيل.',
      en: 'Varieties vary by season — please contact us for details.'
    },
    packaging: {
      ar: 'خيارات تعبئة متناسبة مع متطلبات العميل والسوق.',
      en: 'Packaging solutions customized to buyer and market needs.'
    },
    specifications: {
      ar: 'تُحدد التفاصيل الدقيقة عند التواصل مع فريق التصدير.',
      en: 'Detailed specifications are confirmed with our export team upon inquiry.'
    },
    availability: {
      ar: 'متاح موسمياً — يُرجى الاستفسار عن التوفر الحالي.',
      en: 'Seasonally available — please inquire for current availability.'
    }
  },
  {
    id: 'peppers',
    category: 'vegetables',
    seasonal: false,
    image: 'assets/products/peppers.jpg',
    name: {
      ar: 'الفلفل',
      en: 'Peppers'
    },
    shortDesc: {
      ar: 'فلفل طازج بألوان زاهية ولمعان طبيعي وقوام مقرمش مناسب لمتطلبات التصدير.',
      en: 'Fresh peppers with vibrant color, natural sheen, and crisp texture suited for export.'
    },
    description: {
      ar: 'نختار الفلفل الطازج بعناية مع الاهتمام بدرجة النضج والتجانس اللوني وسلامة الثمار خلال الفرز والتجهيز والتعبئة.',
      en: 'We select fresh peppers with attention to ripeness, color uniformity, and fruit integrity throughout sorting, handling, and packing.'
    },
    varieties: {
      ar: 'تتوفر الأصناف والألوان حسب الموسم والطلب — يُرجى التواصل.',
      en: 'Varieties and colors depend on season and demand — please inquire.'
    },
    packaging: {
      ar: 'تغليف مناسب لحماية الثمار وتلبية احتياجات العملاء.',
      en: 'Protective packaging configured to buyer specifications.'
    },
    specifications: {
      ar: 'المواصفات والدرجات تُراجع عند تقديم طلب الاستفسار.',
      en: 'Specifications and grading are reviewed upon inquiry.'
    },
    availability: {
      ar: 'التوفر حسب الموسم والطلب — يُرجى التواصل معنا.',
      en: 'Availability by season and demand — please contact us.'
    }
  },
  {
    id: 'cucumbers',
    category: 'vegetables',
    seasonal: false,
    image: 'assets/products/cucumbers.jpg',
    name: {
      ar: 'الخيار',
      en: 'Cucumbers'
    },
    shortDesc: {
      ar: 'خيار طازج بلون أخضر نضر وقرمشة طبيعية، يُفرز ويُجهز بعناية فائقة.',
      en: 'Fresh cucumbers with vibrant green color and crisp snap, carefully sorted and packed.'
    },
    description: {
      ar: 'يُجمع الخيار ويُفحص بعناية للحفاظ على نضارته وملمسه الطبيعي وتناسق شكله بما يلائم احتياجات الأسواق والمستوردين.',
      en: 'Cucumbers are gathered and inspected carefully to preserve natural freshness, crispness, and uniform presentation for buyers.'
    },
    varieties: {
      ar: 'تتوفر الأصناف وفق الموسم والطلب — يُرجى التواصل للتفاصيل.',
      en: 'Varieties depend on season and order volume — please contact us.'
    },
    packaging: {
      ar: 'خيارات تعبئة مرنة تُحدد وفق متطلبات التوريد.',
      en: 'Flexible packing options arranged per supply requirements.'
    },
    specifications: {
      ar: 'يتم الاتفاق على تفاصيل التجهيز مباشرةً مع العميل.',
      en: 'Preparation details are confirmed directly with the buyer.'
    },
    availability: {
      ar: 'التوفر حسب الموسم — يُرجى الاستفسار عند الطلب.',
      en: 'Availability by season — please inquire upon request.'
    }
  },
  {
    id: 'green-beans',
    category: 'vegetables',
    seasonal: true,
    image: 'assets/products/green-beans.jpg',
    name: {
      ar: 'الفاصوليا الخضراء',
      en: 'Green Beans'
    },
    shortDesc: {
      ar: 'فاصوليا خضراء طازجة وطرية بلون نضر وتجانس عالٍ، مجهزة بعناية للأسواق الدولية.',
      en: 'Tender, vibrant fresh green beans with uniform selection, prepared for export markets.'
    },
    description: {
      ar: 'نهتم بانتقاء الفاصوليا الخضراء الطازجة وفرزها بعناية وتعبئتها بما يحافظ على لونها وقرمشتها ونضارتها حتى وصولها إلى العميل.',
      en: 'We select fresh green beans with attentive sorting and protective packing designed to preserve color, crispness, and freshness.'
    },
    varieties: {
      ar: 'تتوفر الأصناف حسب الموسم الزراعي — يُرجى التواصل للاستفسار.',
      en: 'Varieties vary by growing season — please reach out to inquire.'
    },
    packaging: {
      ar: 'تعبئة وتغليف مرنان بما يخدم احتياجات العميل.',
      en: 'Flexible packaging options suited to buyer needs.'
    },
    specifications: {
      ar: 'تُؤكد تفاصيل الفرز والتجهيز عند الاستفسار التجاري.',
      en: 'Sorting and preparation specs are confirmed upon business inquiry.'
    },
    availability: {
      ar: 'متاح موسمياً — يُرجى الاستفسار عن التوفر الحالي.',
      en: 'Seasonally available — please inquire for current availability.'
    }
  }
];
