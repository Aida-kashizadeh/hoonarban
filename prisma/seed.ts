import 'dotenv/config';
import { prisma } from '../src/lib/prisma';

const artists = [
  {
    slug: 'negar-ahmadi',
    displayName: 'نگار احمدی',
    phone: '09120000001',
    city: 'تهران',
    verified: true,
    bio: 'نقاش معاصر و فارغ‌التحصیل کارشناسی ارشد نقاشی. در آثارش رنگ، خاطره و سکوت را در قالب بوم‌های گرم و لایه‌لایه روایت می‌کند. آثار او در چند نمایشگاه گروهی و انفرادی در تهران و اصفهان به نمایش درآمده است.',
  },
  {
    slug: 'kaveh-rostami',
    displayName: 'کاوه رستمی',
    phone: '09120000002',
    city: 'اصفهان',
    verified: true,
    bio: 'خوشنویس و نقاش‌خط با بیش از پانزده سال تجربه در نستعلیق و خط ثلث. تلاش می‌کند حرف‌های امروز را با ظرافت خط کهن بنویسد.',
  },
  {
    slug: 'sara-moradi',
    displayName: 'سارا مرادی',
    phone: '09120000003',
    city: 'شیراز',
    verified: true,
    bio: 'عکاس هنری با تمرکز بر منظره‌های خاموش و نور طبیعی. عاشق عکاسی آنالوگ و چاپ دستی است.',
  },
  {
    slug: 'amirhossein-tavakoli',
    displayName: 'امیرحسین توکلی',
    phone: '09120000004',
    city: 'تهران',
    verified: false,
    bio: 'مجسمه‌ساز و سفالگر. فرم‌های ساده، بافت خاک و لعاب‌های آزمایشگاهی عناصر اصلی آثار او هستند.',
  },
  {
    slug: 'maryam-sadeghi',
    displayName: 'مریم صادقی',
    phone: '09120000005',
    city: 'تبریز',
    verified: true,
    bio: 'هنرمند چاپ دستی و گرافیست. با تکنیک‌های لینو و سیلك‌اسکرین نقش‌مایه‌های کهن ایرانی را بازخوانی می‌کند.',
  },
  {
    slug: 'arash-nikpour',
    displayName: 'آرش نیک‌پور',
    phone: '09120000006',
    city: 'مشهد',
    verified: false,
    bio: 'تصویرساز و هنرمند دیجیتال. مرز میان تصویرسازی روایی و هنر مولد را کاوش می‌کند.',
  },
];

const galleries = [
  { slug: 'haft-rang', name: 'گالری هفت‌رنگ', city: 'تهران', bio: 'گالری تخصصی نقاشی معاصر ایران؛ میزبان نمایشگاه‌های ماهانه هنرمندان جوان.' },
  { slug: 'mehr-gallery', name: 'گالری مهر', city: 'اصفهان', bio: 'گالری تخصصی خوشنویسی و هنرهای سنتی با تمرکز بر نسل جدید خوشنویسان.' },
  { slug: 'aftab-gallery', name: 'گالری آفتاب', city: 'شیراز', bio: 'فضای نمایش هنرهای تجسمی و عکاسی با تمرکز بر هنرمندان جنوب کشور.' },
];

type SeedArtwork = {
  slug: string;
  title: string;
  artist: string;
  gallery?: string;
  category: string;
  medium: string;
  dimensions: string;
  year: number;
  price: number;
  images: string[];
  featured?: boolean;
  description: string;
};

const artworks: SeedArtwork[] = [
  {
    slug: 'sokut-e-zaferani',
    title: 'سکوت زعفرانی',
    artist: 'negar-ahmadi',
    gallery: 'haft-rang',
    category: 'PAINTING',
    medium: 'رنگ روغن روی بوم',
    dimensions: '۱۰۰ × ۸۰ سانتی‌متر',
    year: 2025,
    price: 48000000,
    images: ['/artworks/01.svg'],
    featured: true,
    description:
      'بوم گرمی از طیف‌های زعفرانی و خاکی که در آن سکوت، مثل نور عصر یک روز پاییزی، لایه‌لایه روی هم نشسته است. لایه‌های رنگ با کاردک و قلم‌مو ساخته شده‌اند تا بافت اثر در نور طبیعی زنده شود.',
  },
  {
    slug: 'bagh-e-penhan',
    title: 'باغ پنهان',
    artist: 'negar-ahmadi',
    gallery: 'haft-rang',
    category: 'PAINTING',
    medium: 'اکریلیک روی بوم',
    dimensions: '۹۰ × ۷۰ سانتی‌متر',
    year: 2024,
    price: 36500000,
    images: ['/artworks/03.svg'],
    featured: true,
    description: 'روایتی انتزاعی از باغ ایرانی؛ جایی که فرم‌های طبیعی در هم می‌آمیزند و فضایی آرام و پنهان می‌سازند.',
  },
  {
    slug: 'raqs-e-noor',
    title: 'رقص نور',
    artist: 'negar-ahmadi',
    category: 'PAINTING',
    medium: 'آبرنگ روی کاغذ پنبه',
    dimensions: '۵۰ × ۷۰ سانتی‌متر',
    year: 2025,
    price: 18000000,
    images: ['/artworks/04.svg'],
    description: 'آبرنگی لطیف که حرکت نور روی سطح آب را به زبان رنگ ترجمه می‌کند. مناسب برای قاب‌بندی با پاسپارتو.',
  },
  {
    slug: 'doaye-sobh',
    title: 'دعای صبح',
    artist: 'kaveh-rostami',
    gallery: 'mehr-gallery',
    category: 'CALLIGRAPHY',
    medium: 'نستعلیق با مرکب روی کاغذ دست‌ساز',
    dimensions: '۶۰ × ۴۰ سانتی‌متر',
    year: 2025,
    price: 22000000,
    images: ['/artworks/05.svg'],
    featured: true,
    description: 'قطعه‌ای در خط نستعلیق با ترکیب‌بندی آزاد و فضای خالی حساب‌شده. کاغذ دست‌ساز و مرکب سنتی، بافت اثر را طبیعی کرده است.',
  },
  {
    slug: 'harf-e-del',
    title: 'حرف دل',
    artist: 'kaveh-rostami',
    gallery: 'mehr-gallery',
    category: 'CALLIGRAPHY',
    medium: 'نقاشی‌خط روی بوم',
    dimensions: '۱۰۰ × ۱۰۰ سانتی‌متر',
    year: 2024,
    price: 45000000,
    images: ['/artworks/06.svg'],
    description: 'ترکیبی از خوشنویسی و رنگ؛ حروف در بوم می‌رقصند و فضایی معاصر می‌سازند.',
  },
  {
    slug: 'sokut-e-kavir',
    title: 'سکوت کویر',
    artist: 'sara-moradi',
    gallery: 'aftab-gallery',
    category: 'PHOTOGRAPHY',
    medium: 'عکاسی آنالوگ، چاپ رنگی روی کاغذ فاین‌آرت',
    dimensions: '۷۰ × ۵۰ سانتی‌متر',
    year: 2024,
    price: 9800000,
    images: ['/artworks/07.svg'],
    featured: true,
    description: 'قابی از سکوت کویر در ساعت‌های اول صبح؛ نور کم و بافت دانه‌دانه فیلم آنالوگ، حس آرامش را دوچندان می‌کند.',
  },
  {
    slug: 'mah-e-sobhgahi',
    title: 'مه صبحگاهی',
    artist: 'sara-moradi',
    gallery: 'aftab-gallery',
    category: 'PHOTOGRAPHY',
    medium: 'عکاسی دیجیتال، چاپ فاین‌آرت',
    dimensions: '۶۰ × ۴۰ سانتی‌متر',
    year: 2025,
    price: 7500000,
    images: ['/artworks/08.svg'],
    description: 'مهی که پیش از طلوع آفتاب روی دشت می‌نشیند؛ ثبت‌شده با لنز ۵۰ میلی‌متری و چاپ با کاغذ مات.',
  },
  {
    slug: 'form-o-sokut',
    title: 'فرم و سکوت',
    artist: 'amirhossein-tavakoli',
    category: 'SCULPTURE',
    medium: 'سفال لعاب‌دار',
    dimensions: '۴۵ × ۲۰ × ۲۰ سانتی‌متر',
    year: 2025,
    price: 58000000,
    images: ['/artworks/09.svg'],
    featured: true,
    description: 'مجسمه‌ای دست‌ساز با فرم‌های نرم و لعاب خاکی؛ هر زاویه دید، خوانش تازه‌ای از حجم می‌دهد.',
  },
  {
    slug: 'khab-e-sang',
    title: 'خواب سنگ',
    artist: 'amirhossein-tavakoli',
    category: 'SCULPTURE',
    medium: 'برنز با پتینه طبیعی',
    dimensions: '۳۰ × ۱۵ × ۱۵ سانتی‌متر',
    year: 2024,
    price: 85000000,
    images: ['/artworks/10.svg'],
    description: 'اثری برنزی الهام‌گرفته از سنگ‌های فرسوده کویر؛ پتینه طبیعی روی سطح، گذر زمان را روایت می‌کند.',
  },
  {
    slug: 'naqshmayeha-ye-kohan',
    title: 'نقش‌مایه‌های کهن',
    artist: 'maryam-sadeghi',
    category: 'PRINT',
    medium: 'چاپ لینو، نسخه ۳ از ۱۵',
    dimensions: '۵۰ × ۳۵ سانتی‌متر',
    year: 2025,
    price: 12500000,
    images: ['/artworks/11.svg'],
    featured: true,
    description: 'چاپ دستی لینو با نقش‌مایه‌های برگرفته از هنر کهن ایرانی. نسخه‌ها امضا و شماره‌گذاری شده‌اند.',
  },
  {
    slug: 'shahr-e-binam',
    title: 'شهر بی‌نام',
    artist: 'maryam-sadeghi',
    category: 'PRINT',
    medium: 'سیلك‌اسکرین روی کاغذ کتان',
    dimensions: '۷۰ × ۵۰ سانتی‌متر',
    year: 2024,
    price: 15000000,
    images: ['/artworks/12.svg'],
    description: 'تصویری انتزاعی از شهر و آدم‌هایش؛ چاپ سیلک با سه رنگ و لایه‌های دقیق.',
  },
  {
    slug: 'madar-e-khiyal',
    title: 'مدار خیال',
    artist: 'arash-nikpour',
    category: 'DIGITAL',
    medium: 'تصویرسازی دیجیتال، چاپ فاین‌آرت',
    dimensions: '۸۰ × ۸۰ سانتی‌متر',
    year: 2026,
    price: 28000000,
    images: ['/artworks/01.svg'],
    featured: true,
    description: 'اثری دیجیتال دربارهٔ رابطه ذهن و آسمان؛ چاپ‌شده با کیفیت گالری روی کاغذ آرشیوی.',
  },
  {
    slug: 'nime-shab',
    title: 'نیمه‌شب',
    artist: 'arash-nikpour',
    category: 'DIGITAL',
    medium: 'هنر مولد، ویرایش امضاشده',
    dimensions: '۶۰ × ۶۰ سانتی‌متر',
    year: 2026,
    price: 19000000,
    images: ['/artworks/03.svg'],
    description: 'کاوشی در نور و سایه با الگوریتم‌های تصویرسازی؛ نسخه‌محدود و امضاشده.',
  },
  {
    slug: 'khatere-i-az-baran',
    title: 'خاطره‌ای از باران',
    artist: 'negar-ahmadi',
    gallery: 'haft-rang',
    category: 'PAINTING',
    medium: 'رنگ روغن روی بوم',
    dimensions: '۸۰ × ۶۰ سانتی‌متر',
    year: 2026,
    price: 42000000,
    images: ['/artworks/02.svg'],
    description: 'بومی بارانی با طیف‌های سرد و گرم که خاطره‌ای شخصی را به فضایی عمومی بدل می‌کند.',
  },
];

const exhibitions = [
  {
    slug: 'revayat-e-rang',
    title: 'روایت رنگ',
    venue: 'گالری هفت‌رنگ',
    city: 'تهران',
    startsOn: '2026-12-25T00:00:00+03:30',
    endsOn: '2027-01-10T00:00:00+03:30',
    imageUrl: '/exhibitions/01.svg',
    description: 'نمایشگاه گروهی نقاشی معاصر با آثار نگار احمدی و هنرمندان مهمان؛ روایتی از رنگ، خاطره و سکوت.',
  },
  {
    slug: 'khat-o-khiyal',
    title: 'خط و خیال',
    venue: 'گالری مهر',
    city: 'اصفهان',
    startsOn: '2027-01-15T00:00:00+03:30',
    endsOn: '2027-02-05T00:00:00+03:30',
    imageUrl: '/exhibitions/02.svg',
    description: 'نمایشی از خوشنویسی معاصر و نقاشی‌خط؛ گفت‌وگوی کلمه و فرم در آثار کاوه رستمی و نسل جدید خوشنویسان.',
  },
  {
    slug: 'ghabhaye-khamush',
    title: 'قاب‌های خاموش',
    venue: 'گالری آفتاب',
    city: 'شیراز',
    startsOn: '2026-11-20T00:00:00+03:30',
    endsOn: '2026-12-15T00:00:00+03:30',
    imageUrl: '/exhibitions/03.svg',
    description: 'نمایشگاه عکاسی سارا مرادی؛ منظره‌های خاموش جنوب ایران در نور طبیعی.',
  },
];

const posts = [
  {
    slug: 'choose-original-art',
    title: 'چطور یک اثر هنری اصل را انتخاب کنیم؟',
    excerpt: 'چند معیار ساده برای اینکه با خیال راحت اثری انتخاب کنید که سال‌ها از آن لذت ببرید.',
    coverUrl: '/artworks/01.svg',
    publishedAt: '2026-12-10T10:00:00+03:30',
    body: `انتخاب یک اثر هنری اصیل، پیش از هر چیز یک تجربه شخصی است؛ اما چند معیار ساده کمک می‌کند مطمئن‌تر انتخاب کنید.

۱. اصالت و امضای هنرمند: وجود امضای هنرمند، شماره نسخه در آثار چاپی و گواهی اصالت، نشانه‌های مهمی هستند.
۲. تکنیک و مواد: بدانید اثر با چه متریالی خلق شده؛ نقاشی روی بوم، چاپ فاین‌آرت و مجسمه سفالی هر کدام نگهداری خاص خودشان را می‌خواهند.
۳. رابطه شخصی: اثری را انتخاب کنید که با آن روزمره زندگی کنید. جایی که اثر را می‌آویزید، نور و فضای اطراف آن را در نظر بگیرید.
۴. داستان هنرمند: روایت هنرمند پشت اثر، ارزش معنوی آن را بیشتر می‌کند و به شما کمک می‌کند آگاهانه انتخاب کنید.

در هنربان، جزئیات تکنیک، ابعاد و سال خلق هر اثر کنار داستان هنرمند آمده است تا انتخاب شما شفاف‌تر باشد.`,
  },
  {
    slug: 'negar-ahmadi-interview',
    title: 'گفت‌وگو با نگار احمدی: رنگ، خاطره و سکوت',
    excerpt: 'نگار احمدی از لایه‌های رنگ، خاطره‌های کودکی و سکوتی می‌گوید که در بوم‌هایش جریان دارد.',
    coverUrl: '/artworks/03.svg',
    publishedAt: '2026-12-05T10:00:00+03:30',
    body: `نگار احمدی نقاش معاصر تهرانی است که آثارش با طیف‌های گرم و بافت‌های لایه‌لایه شناخته می‌شوند.

او درباره فرایند خلق اثر می‌گوید: «برای من نقاشی شبیه حرف زدن بی‌صدا است. لایه‌های رنگ را آن‌قدر روی هم می‌گذارم تا حس درست پیدا شود؛ گاهی یک بوم هفته‌ها روی گوشه کارگاه می‌ماند.»

آثار او در نمایشگاه «روایت رنگ» در گالری هفت‌رنگ تهران به نمایش درمی‌آید و چند اثر از مجموعه اخیرش در هنربان عرضه شده است.`,
  },
  {
    slug: 'buying-calligraphy',
    title: 'راهنمای خرید آثار خوشنویسی',
    excerpt: 'از خط نستعلیق تا نقاشی‌خط؛ چه نکاتی را پیش از خرید یک قطعه خوشنویسی بدانیم.',
    coverUrl: '/artworks/05.svg',
    publishedAt: '2026-11-28T10:00:00+03:30',
    body: `خوشنویسی یکی از اصیل‌ترین هنرهای ایرانی است و خرید آن نیاز به چند نکته ساده دارد.

- نوع خط: نستعلیق، ثلث، شکسته و نقاشی‌خط هر کدام زبان بصری خودشان را دارند.
- کاغذ و مرکب: کاغذ دست‌ساز و مرکب سنتی دوام و زیبایی بیشتری به اثر می‌دهند.
- قاب‌بندی: برای قطعات کاغذی، پاسپارتو و شیشه ضدبازتاب از اثر محافظت می‌کند.
- امضا و تاریخ: وجود امضای خوشنویس، اصالت اثر را نشان می‌دهد.

آثار کاوه رستمی با ترکیب نستعلیق و فضای خالی حساب‌شده، از گزینه‌های محبوب مجموعه‌داران جوان است.`,
  },
];

async function main() {
  for (const a of artists) {
    const user = await prisma.user.upsert({
      where: { phone: a.phone },
      update: { name: a.displayName, role: 'ARTIST' },
      create: { phone: a.phone, name: a.displayName, role: 'ARTIST' },
    });
    await prisma.artistProfile.upsert({
      where: { slug: a.slug },
      update: { displayName: a.displayName, bio: a.bio, city: a.city, verified: a.verified, userId: user.id },
      create: {
        slug: a.slug,
        displayName: a.displayName,
        bio: a.bio,
        city: a.city,
        verified: a.verified,
        userId: user.id,
      },
    });
  }

  for (const g of galleries) {
    await prisma.gallery.upsert({
      where: { slug: g.slug },
      update: { name: g.name, city: g.city, bio: g.bio },
      create: { slug: g.slug, name: g.name, city: g.city, bio: g.bio },
    });
  }

  for (const a of artworks) {
    const galleryData = a.gallery ? { connect: { slug: a.gallery } } : undefined;
    await prisma.artwork.upsert({
      where: { slug: a.slug },
      update: {
        title: a.title,
        category: a.category,
        medium: a.medium,
        dimensions: a.dimensions,
        year: a.year,
        price: a.price,
        description: a.description,
        images: a.images,
        status: 'PUBLISHED',
        featured: Boolean(a.featured),
        artist: { connect: { slug: a.artist } },
        ...(galleryData ? { gallery: galleryData } : {}),
      },
      create: {
        slug: a.slug,
        title: a.title,
        category: a.category,
        medium: a.medium,
        dimensions: a.dimensions,
        year: a.year,
        price: a.price,
        description: a.description,
        images: a.images,
        status: 'PUBLISHED',
        featured: Boolean(a.featured),
        artist: { connect: { slug: a.artist } },
        ...(galleryData ? { gallery: galleryData } : {}),
      },
    });
  }

  for (const ex of exhibitions) {
    const data = {
      title: ex.title,
      venue: ex.venue,
      city: ex.city,
      startsOn: new Date(ex.startsOn),
      endsOn: new Date(ex.endsOn),
      description: ex.description,
      imageUrl: ex.imageUrl,
    };
    await prisma.exhibition.upsert({
      where: { slug: ex.slug },
      update: data,
      create: { slug: ex.slug, ...data },
    });
  }

  for (const post of posts) {
    const data = {
      title: post.title,
      excerpt: post.excerpt,
      body: post.body,
      coverUrl: post.coverUrl,
      publishedAt: new Date(post.publishedAt),
    };
    await prisma.journalPost.upsert({
      where: { slug: post.slug },
      update: data,
      create: { slug: post.slug, ...data },
    });
  }

  console.log('seed ok');
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
