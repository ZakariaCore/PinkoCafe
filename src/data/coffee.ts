import type { ProductItem } from '../types/product';
import makiato from '../assets/coffee/makiato.webp';
import conbana from '../assets/coffee/conbana.webp';
import turkeycoffee from '../assets/coffee/turkeycoffee.webp';
import chekrato from '../assets/coffee/chekrato.webp';
import vitnamcoffee from '../assets/coffee/vitnamcoffee.webp';

export const coffeeItems: ProductItem[] = [
  {
    id: 1,
    origin: 'إيطالية',
    name: 'إسبريسو',
    description: 'قهوة مركّزة تُعدّ الأساس لمعظم المشروبات. يُستخرج عبر ضخ ماء ساخن عالي الضغط خلال البن المطحون ناعماً لينتج شوتاً كثيفاً يعلوه طبقة كريما ذهبية.',
    tag: 'الأساس الأول',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80',
    price: 2.5
  },
  {
    id: 2,
    origin: 'إيطالية',
    name: 'كابتشينو',
    description: 'ثلاثي متوازن من الإسبريسو والحليب المبخر والرغوة بأجزاء متساوية. يأتي بثلاثة أشكال: رطب وجاف ومثلج، ويُعدّ من أشهر مشروبات القهوة عالمياً.',
    tag: 'الأشهر عالمياً',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80',
    price: 4
  },
  {
    id: 3,
    origin: 'إيطالية',
    name: 'لاتيه',
    description: 'شوت إسبريسو يُغمر بكمية وافرة من الحليب المبخر مع رغوة خفيفة في الأعلى. مذاقه ناعم وكريمي، مثالي لمن يفضلون قهوة خفيفة الحموضة.',
    tag: 'الأكثر نعومةً',
    category: 'hot-modern',
    image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&q=80',
    price: 4.5
  },
  {
    id: 4,
    origin: 'إيطالية / أمريكية',
    name: 'أمريكانو',
    description: 'إسبريسو يُمدّد بالماء الساخن لينتج مشروباً يشبه القهوة السوداء في حجمه لكن بنكهة أعمق. نشأ مع الجنود الأمريكيين في إيطاليا إبان الحرب العالمية الثانية.',
    tag: 'الأكثر انتشاراً',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=400&q=80',
    price: 3
  },
  {
    id: 5,
    origin: 'إيطالية / يمنية',
    name: 'موكا',
    description: 'إسبريسو وحليب مبخر مع الشوكولاتة، والاسم مستوحى من ميناء موكّا اليمني الشهير بحبوب البن. مزيج يُرضي محبي القهوة والشوكولاتة معاً.',
    tag: 'للمحبين',
    category: 'hot-modern',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&q=80',
    price: 5
  },
  {
    id: 6,
    origin: 'إيطالية',
    name: 'ماكياتو',
    description: 'كلمة تعني "ملطّخ" بالإيطالية؛ إسبريسو قوي تُضاف إليه قطرة صغيرة من الحليب الرغوي لتلطيف حدته دون إخفاء شخصيته.',
    tag: 'قوي ومتوازن',
    category: 'hot-classic',
    image: makiato,
    price: 4
  },
  {
    id: 7,
    origin: 'إسبانية',
    name: 'كورتادو',
    description: 'حليب مبخر يُقطع (cortar) الإسبريسو بنسبة 1:1 تقريباً، فينتج مشروب صغير الحجم قوي النكهة دون أن تطغى عليه المرارة. يُقدّم في كوب معدني صغير.',
    tag: 'متوازن الحجم',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
    price: 3.5
  },
  {
    id: 8,
    origin: 'إيطالية',
    name: 'دويبيو',
    description: '"مضاعف" بالإيطالية؛ شوتان من الإسبريسو في كوب واحد لمن يرغب في طاقة مضاعفة ونكهة أكثر كثافة. القاعدة التي يبني عليها كثير من الباريستا مشروباتهم.',
    tag: 'قوة مضاعفة',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=400&q=80',
    price: 3
  },
  {
    id: 9,
    origin: 'إيطالية',
    name: 'ريستريتو',
    description: 'نسخة أكثر تركيزاً من الإسبريسو تُستخرج بنصف كمية الماء في نفس الوقت تقريباً، فتكون أحلى وأكثر كثافة وأقل مرارة.',
    tag: 'الأكثر تركيزاً',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80',
    price: 3
  },
  {
    id: 10,
    origin: 'إيطالية',
    name: 'لونغو',
    description: 'إسبريسو بوقت استخراج أطول مع كمية ماء أكبر. الناتج مشروب أوسع نكهةً وأقل كثافةً من الإسبريسو لكنه يمتلك تعقيداً مختلفاً.',
    tag: 'طويل النكهة',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=400&q=80',
    price: 3
  },
  {
    id: 11,
    origin: 'إيطالية',
    name: 'إسبريسو كون بانا',
    description: 'شوت إسبريسو يعلوه طبقة من الكريمة الطازجة المخفوقة. التباين بين حرارة القهوة المركزة ونعومة الكريمة الباردة هو جوهر هذا المشروب الفاخر.',
    tag: 'فاخر',
    category: 'hot-classic',
    image: conbana,
    price: 4.5
  },
  {
    id: 12,
    origin: 'أسترالية / نيوزيلندية',
    name: 'فلات وايت',
    description: 'نشأ في ثمانينيات القرن الماضي؛ إسبريسو قوي مع حليب مبخر ناعم جداً تكون رغوته رقيقة شفافة تقريباً، مما يُبرز نكهة القهوة أمام الحليب.',
    tag: 'الأسترالي المميز',
    category: 'hot-modern',
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=400&q=80',
    price: 4.5
  },
  {
    id: 13,
    origin: 'أسترالية / نيوزيلندية',
    name: 'لونغ بلاك',
    description: 'يختلف عن الأمريكانو في طريقة التحضير؛ هنا يُضاف الإسبريسو فوق الماء الساخن مما يحافظ على الكريما، فيبدو المشروب مختلفاً في الهشاشة والعمق.',
    tag: 'أستراليا المميزة',
    category: 'hot-modern',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=400&q=80',
    price: 3.5
  },
  {
    id: 14,
    origin: 'فرنسية',
    name: 'كافيه أو لايت',
    description: 'قهوة بالحليب بالفرنسية؛ تقليد يومي صباحي يُمزج فيه التقطير القوي مع الحليب المبخر بأجزاء متساوية في أكواب كبيرة للاستمتاع ببطء.',
    tag: 'الصباح الفرنسي',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&q=80',
    price: 4
  },
  {
    id: 15,
    origin: 'برتغالية',
    name: 'جالاو',
    description: 'شوت إسبريسو في كوب طويل يمتلئ بالحليب المبخر بنسبة 3:1 تقريباً لصالح الحليب. الناتج مشروب خفيف ودافئ مناسب للاسترخاء.',
    tag: 'البرتغالي الخفيف',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80',
    price: 4
  },
  {
    id: 16,
    origin: 'تركية / عثمانية',
    name: 'القهوة التركية',
    description: 'تاريخ يمتد للإمبراطورية العثمانية؛ تُغلى حبوب مطحونة ناعمة جداً مع الماء والسكر في ركوة حتى تتشكل رغوة على السطح. تُقدّم دون ترشيح.',
    tag: 'التراث والأصالة',
    category: 'hot-classic',
    image: turkeycoffee,
    price: 3.5
  },
  {
    id: 17,
    origin: 'أمريكية',
    name: 'قهوة التقطير',
    description: 'الطريقة الأكثر شيوعاً في المنازل الأمريكية؛ ماء ساخن يتسرب ببطء خلال البن المطحون والمرشح ليصبّ في إبريق. بسيطة وموثوقة وقابلة للتخصيص.',
    tag: 'الأكثر إنتاجاً',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
    price: 3
  },
  {
    id: 18,
    origin: 'أمريكية',
    name: 'بلاك آي',
    description: 'قهوة سوداء عادية تُضاف إليها جرعة إسبريسو إضافية، وتُعرف أيضاً بـ"هامر هيد". ارتفاع الكافيين الحاد يجعلها مشروب أصحاب الجداول المكثفة.',
    tag: 'الأعلى كافيين',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
    price: 4
  },
  {
    id: 19,
    origin: 'أمريكية',
    name: 'ريد آي',
    description: 'مزيج من قهوة مرشوشة وشوت إسبريسو. سمّيت بهذا الاسم نسبةً للعيون المتعبة الحمراء لمن يحتاج جرعة كافيين إضافية لإكمال يومه.',
    tag: 'طارد النعاس',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80',
    price: 4
  },
  {
    id: 20,
    origin: 'عصرية',
    name: 'بولت برووف',
    description: 'قهوة تُخلط مع زبدة الأبقار المربّاة على عشب وزيت MCT المستخرج من جوز الهند. تهدف إلى طاقة مستدامة وتركيز ذهني عالٍ دون ارتفاع مفاجئ في السكر.',
    tag: 'الباحثون عن البيوهاك',
    category: 'hot-modern',
    image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=400&q=80',
    price: 6
  },
  {
    id: 21,
    origin: 'أمريكية',
    name: 'كولد برو',
    description: 'بن مطحون خشناً يُنقع في ماء بارد لمدة 12–24 ساعة. الناتج قهوة أقل حموضةً وأكثر نعومةً مع طعم طبيعي غني يختلف كلياً عن القهوة المثلجة العادية.',
    tag: 'أقل حموضةً',
    category: 'cold',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&q=80',
    price: 5
  },
  {
    id: 22,
    origin: 'أمريكية',
    name: 'نيترو كوفي',
    description: 'كولد برو يُضخ فيه النيتروجين عبر صنبور مشابه لصنبور البيرة الحرفية. تنتج رغوة ناعمة كريمية وتأثير بصري متدفق رائع دون الحاجة لحليب.',
    tag: 'تجربة بصرية',
    category: 'cold',
    image: 'https://images.unsplash.com/photo-1578020190125-f4f7c18bc9cb?w=400&q=80',
    price: 6
  },
  {
    id: 23,
    origin: 'إيطالية',
    name: 'آيس لاتيه',
    description: 'إسبريسو مصبوب فوق ثلج مع حليب بارد. بسيط في تحضيره لكنه يتطلب توازناً دقيقاً بين الإسبريسو ودرجة التخفيف ليحافظ على الهوية.',
    tag: 'البارد الكلاسيكي',
    category: 'cold',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&q=80',
    price: 5
  },
  {
    id: 24,
    origin: 'أمريكية',
    name: 'آيس كاراميل ماكياتو',
    description: 'حليب بارد فوق ثلج، ثم إسبريسو يُسكب من الأعلى ليتدرج اللون، وتُرسم خطوط الكراميل كلمسة أخيرة. من أجمل المشروبات بصرياً.',
    tag: 'الأجمل تصويراً',
    category: 'cold',
    image: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=400&q=80',
    price: 6
  },
  {
    id: 25,
    origin: 'أمريكية / ستاربكس',
    name: 'فرابتشينو',
    description: 'خليط من القهوة والحليب والثلج والسيروب يُخلط في خلاط ليصبح مشروباً سميكاً كالعصير. المشروب الأمثل للصيف لمن يجمعون بين القهوة والحلوى.',
    tag: 'الصيفي المحبوب',
    category: 'cold',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80',
    price: 6.5
  },
  {
    id: 26,
    origin: 'إيطالية',
    name: 'شيكيراتو',
    description: 'إسبريسو طازج مع ثلج وسكر يُرجّ في شاكر كوكتيل بقوة. الاحتكاك السريع يخلق رغوة ناعمة مميزة وقوام خفيف لا تستطيع أي طريقة أخرى تحقيقه.',
    tag: 'الإيطالي المنعش',
    category: 'cold',
    image: chekrato,
    price: 5
  },
  {
    id: 27,
    origin: 'جزائرية',
    name: 'مازاجران',
    description: 'من أقدم مشروبات القهوة الباردة الموثّقة؛ قهوة باردة بالثلج تُحلّى أحياناً وتُعزّز بقليل من عصير الليمون لنكهة منعشة غير متوقعة.',
    tag: 'الأقدم تاريخياً',
    category: 'cold',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
    price: 4.5
  },
  {
    id: 28,
    origin: 'فيتنامية',
    name: 'القهوة الفيتنامية المثلجة',
    description: 'تُصفّى القهوة القوية ببطء عبر مرشح فيتنامي خاص فوق الثلج، ثم يُضاف الحليب المكثف المحلى ليمنحها كثافة حلوة غريبة تعكس الهوية الفيتنامية.',
    tag: 'ثقيل وحلو',
    category: 'cold',
    image: vitnamcoffee,
    price: 5
  },
  {
    id: 29,
    origin: 'إيطالية',
    name: 'أفوجاتو',
    description: 'شوت إسبريسو ساخن يُسكب فوق كرة آيس كريم فانيليا. التباين الحراري والطعمي يخلق لحظة قصيرة من التحوّل اللذيذ قبل أن يذوب كل شيء.',
    tag: 'قهوة ودسير معاً',
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&q=80',
    price: 5.5
  },
  {
    id: 30,
    origin: 'عالمية',
    name: 'القهوة السوداء',
    description: 'الشكل الأنقى؛ ماء ساخن وبن مطحون لا شيء غيرهما. مذاقها الحقيقي يكشف جودة الحبة ومستوى التحميص وطريقة التحضير دون أي إخفاء.',
    tag: 'الأصفى',
    category: 'hot-classic',
    image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=400&q=80',
    price: 2.5
  }
];
