import { Injectable, OnModuleInit, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pooja } from './entities/pooja.entity';
import { PoojaCategory } from './entities/pooja-category.entity';
import { PoojaImage } from './entities/pooja-image.entity';

@Injectable()
export class PoojasService implements OnModuleInit {
  private readonly logger = new Logger(PoojasService.name);
  private readonly blockedPoojaKeywords = ['sai baba', 'saibaba', 'shirdi sai'];

  private shouldIncludePooja(name: string): boolean {
    const normalizedName = name.toLowerCase();
    return !this.blockedPoojaKeywords.some((keyword) => normalizedName.includes(keyword));
  }

  constructor(
    @InjectRepository(Pooja)
    private readonly poojaRepository: Repository<Pooja>,
    @InjectRepository(PoojaCategory)
    private readonly categoryRepository: Repository<PoojaCategory>,
    @InjectRepository(PoojaImage)
    private readonly imageRepository: Repository<PoojaImage>,
  ) {}

  async onModuleInit() {
    await this.seedPoojas();
  }

  async findAll(query?: {
    category?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    isOnline?: boolean;
    sort?: string;
  }): Promise<Pooja[]> {
    const qb = this.poojaRepository
      .createQueryBuilder('pooja')
      .leftJoinAndSelect('pooja.category', 'category')
      .leftJoinAndSelect('pooja.images', 'images')
      .where('pooja.isActive = :isActive', { isActive: true });

    if (query?.category && query.category !== 'All') {
      qb.andWhere('(category.slug = :cat OR category.name = :cat)', {
        cat: query.category,
      });
    }

    if (query?.search) {
      qb.andWhere(
        '(LOWER(pooja.name) LIKE LOWER(:search) OR LOWER(pooja.shortDescription) LIKE LOWER(:search))',
        { search: `%${query.search}%` },
      );
    }

    if (query?.minPrice !== undefined) {
      qb.andWhere('pooja.price >= :minPrice', { minPrice: query.minPrice });
    }

    if (query?.maxPrice !== undefined) {
      qb.andWhere('pooja.price <= :maxPrice', { maxPrice: query.maxPrice });
    }

    if (query?.sort === 'price-low') {
      qb.orderBy('pooja.price', 'ASC');
    } else if (query?.sort === 'price-high') {
      qb.orderBy('pooja.price', 'DESC');
    } else {
      qb.orderBy('pooja.rating', 'DESC');
    }

    const poojas = await qb.getMany();
    return poojas.filter((pooja) => this.shouldIncludePooja(pooja.name));
  }

  async findBySlug(slug: string): Promise<Pooja> {
    const pooja = await this.poojaRepository.findOne({
      where: { slug },
      relations: { category: true, images: true },
    });

    if (!pooja) {
      throw new NotFoundException(`Pooja with slug '${slug}' not found`);
    }

    return pooja;
  }

  async findById(id: string): Promise<Pooja> {
    const pooja = await this.poojaRepository.findOne({
      where: { id },
      relations: { category: true, images: true },
    });

    if (!pooja) {
      throw new NotFoundException(`Pooja not found`);
    }

    return pooja;
  }

  async getCategories(): Promise<PoojaCategory[]> {
    return this.categoryRepository.find();
  }

  async seedPoojas() {
    const categoriesData = [
      { name: 'Ganesh Chaturthi', slug: 'ganesh-chaturthi', description: 'Blessings for new beginnings and removing obstacles' },
      { name: 'Navratri', slug: 'navratri', description: 'Divine feminine power and goddess blessings' },
      { name: 'Griha Pravesh', slug: 'griha-pravesh', description: 'House warming and family harmony' },
      { name: 'Annaprashan', slug: 'annaprashan', description: 'Sacred first grain feeding for baby' },
      { name: 'Dosha Nivaran', slug: 'dosha-nivaran', description: 'Planetary peace and spiritual purification' },
      { name: 'Festivals', slug: 'festivals', description: 'Auspicious festival poojas and havans' },
    ];

    const categoryMap = new Map<string, PoojaCategory>();
    for (const cat of categoriesData) {
      let existing = await this.categoryRepository.findOne({ where: { slug: cat.slug } });
      if (!existing) {
        existing = await this.categoryRepository.save(this.categoryRepository.create(cat));
      }
      categoryMap.set(cat.slug, existing);
    }

    const poojasData = [
      {
        id: 'krishna-janmashtami-2026',
        name: 'Krishna Janmashtami',
        dateStr: 'September 4, 2026',
        dayOfWeek: 'Friday',
        month: 'September',
        description: 'Worship and midnight celebrations commemorating the birth of Lord Krishna. Includes sacred Panchamrit Abhishekam, Laddu Gopal Jhula Seva, and Rohini Nakshatra Sankalpam.',
        deity: 'Lord Sri Krishna',
        image: '/festivals/krishna_janmashtami.jpg',
        dakshina: 2199,
        featured: true,
      },
      {
        id: 'ganesh-chaturthi-2026',
        name: 'Ganesh Chaturthi',
        dateStr: 'September 14, 2026',
        dayOfWeek: 'Monday',
        month: 'September',
        description: 'Welcoming and Pran Pratishtha worship of Lord Ganesha with 21 Modaks, Durva grass offerings, and Ganapati Atharvashirsha chantings for removing hurdles and bringing prosperous beginnings.',
        deity: 'Lord Ganesha',
        image: '/festivals/ganesh_chaturthi.jpg',
        dakshina: 1899,
        featured: true,
      },
      {
        id: 'vishwakarma-puja-2026',
        name: 'Vishwakarma Puja',
        dateStr: 'September 17, 2026',
        dayOfWeek: 'Thursday',
        month: 'September',
        description: 'Special prayers and havan dedicated to the divine architect Lord Vishwakarma. Sanctifies industrial tools, vehicles, machines, workspaces, and instruments for productivity.',
        deity: 'Lord Vishwakarma',
        image: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=600&q=80',
        dakshina: 1799,
      },
      {
        id: 'radha-ashtami-2026',
        name: 'Radha Ashtami',
        dateStr: 'September 18, 2026',
        dayOfWeek: 'Friday',
        month: 'September',
        description: 'Celebrating the sacred birth anniversary of Radha Rani. Performed 15 days after Janmashtami for divine unconditional love, pure devotion, and harmony in marital relationships.',
        deity: 'Shri Radha Rani & Krishna',
        image: '/festivals/krishna_janmashtami.jpg',
        dakshina: 1599,
      },
      {
        id: 'sharad-navratri-2026',
        name: 'Sharad Navratri / Durga Puja',
        dateStr: 'October 11, 2026',
        dayOfWeek: 'Sunday',
        month: 'October',
        description: 'Nine nights of intense Goddess Durga worship, Ghatasthapana, Durga Saptashati Path, and Chandi Havan for victory over internal negativities, health, and fierce spiritual protection.',
        deity: 'Maa Durga (Navadurga)',
        image: '/festivals/durga_puja_navratri.jpg',
        dakshina: 3499,
        featured: true,
      },
      {
        id: 'dussehra-2026',
        name: 'Dussehra (Vijayadashami)',
        dateStr: 'October 20, 2026',
        dayOfWeek: 'Tuesday',
        month: 'October',
        description: 'Celebrating the triumph of Lord Rama over Ravana and Maa Durga over Mahishasura. Auspicious Shami Puja and Aparajita Puja for success in court cases, careers, and ventures.',
        deity: 'Lord Rama & Maa Durga',
        image: 'https://images.unsplash.com/photo-1567591974584-f1832dfbf5f2?auto=format&fit=crop&w=600&q=80',
        dakshina: 2499,
      },
      {
        id: 'dhanteras-2026',
        name: 'Dhanteras',
        dateStr: 'November 6, 2026',
        dayOfWeek: 'Friday',
        month: 'November',
        description: 'Auspicious day for invoking Lord Dhanvantari for vibrant health and Lord Kubera & Goddess Lakshmi for prosperity. Features 13 sacred diyas lighting and metal vessel sanctification.',
        deity: 'Lord Dhanvantari & Kubera',
        image: '/festivals/diwali_lakshmi_puja.jpg',
        dakshina: 2199,
      },
      {
        id: 'diwali-lakshmi-puja-2026',
        name: 'Diwali / Lakshmi Puja',
        dateStr: 'November 9, 2026',
        dayOfWeek: 'Monday',
        month: 'November',
        description: 'The grand festival of lights featuring main Pradosh Kaal worship of Mahalakshmi, Maha Ganesha, and Saraswati with Ashtalakshmi Stotram and silver coin archana.',
        deity: 'Goddess Mahalakshmi & Ganesha',
        image: '/festivals/diwali_lakshmi_puja.jpg',
        dakshina: 2999,
        featured: true,
      },
      {
        id: 'govardhan-puja-2026',
        name: 'Govardhan Puja (Annakut)',
        dateStr: 'November 10, 2026',
        dayOfWeek: 'Tuesday',
        month: 'November',
        description: 'Worship of the Govardhan mountain and offering 56 Bhog (Annakut) to Lord Krishna for shelter, protection against natural disasters, and agrarian abundance.',
        deity: 'Giriraj Govardhan & Krishna',
        image: '/festivals/krishna_janmashtami.jpg',
        dakshina: 1899,
      },
      {
        id: 'bhai-dooj-2026',
        name: 'Bhai Dooj / Chitragupta Puja',
        dateStr: 'November 11, 2026',
        dayOfWeek: 'Wednesday',
        month: 'November',
        description: 'Sacred ritual celebrating the celestial bond of Yamaraj and Yamuna. Includes Yama Tarpan and Chitragupta Puja for long life, protection from untimely dangers, and wisdom.',
        deity: 'Lord Yamaraj & Chitragupta',
        image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
        dakshina: 1499,
      },
      {
        id: 'chhath-puja-2026',
        name: 'Chhath Puja',
        dateStr: 'November 15, 2026',
        dayOfWeek: 'Sunday',
        month: 'November',
        description: 'Four-day rigorous Vedic Mahaparv dedicated to the Sun God (Surya Dev) and Chhathi Maiya. Includes Sandhya and Usha Arghya offerings for family longevity, health, and blessings for children.',
        deity: 'Surya Dev & Chhathi Maiya',
        image: '/festivals/chhath_puja_surya.jpg',
        dakshina: 2799,
        featured: true,
      },
      {
        id: 'tulsi-vivah-2026',
        name: 'Tulsi Vivah',
        dateStr: 'November 21, 2026',
        dayOfWeek: 'Saturday',
        month: 'November',
        description: 'Ceremonial holy marriage of the sacred Tulsi plant to Lord Shaligram (Vishnu). Marks the commencement of auspicious Hindu wedding muhurats and bestows Kanyadan blessings.',
        deity: 'Tulsi Devi & Lord Shaligram',
        image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=600&q=80',
        dakshina: 1999,
      },
      {
        id: 'kartik-purnima-2026',
        name: 'Kartik Purnima (Dev Deepawali)',
        dateStr: 'November 24, 2026',
        dayOfWeek: 'Wednesday',
        month: 'November',
        description: 'Dev Deepawali celebration on Varanasi ghats marking Lord Shiva’s victory over Tripurasura. Holy dip (snan) prayers and floating 365 wick deepams for ancestral liberation.',
        deity: 'Lord Shiva (Tripurari) & Vishnu',
        image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80',
        dakshina: 2199,
      },
      {
        id: 'gita-jayanti-2026',
        name: 'Gita Jayanti',
        dateStr: 'December 20, 2026',
        dayOfWeek: 'Sunday',
        month: 'December',
        description: 'Commemorating the auspicious day Lord Krishna spoke the 700 verses of the Bhagavad Gita to Arjuna at Kurukshetra. Includes Gita Path and Ekadashi Vishnu Sahasranama.',
        deity: 'Shri Krishna & Srimad Bhagavad Gita',
        image: '/festivals/gita_jayanti_krishna.jpg',
        dakshina: 1699,
        featured: true,
      },
    ].map((pooja) => ({
      ...pooja,
      slug: pooja.id,
      categorySlug: 'festivals',
      shortDescription: pooja.description.split('. ')[0] + '.',
      benefits: ['Spiritual blessings', 'Family harmony', 'Prosperity', 'Positive energy'],
      includedItems: ['Puja invocation', 'Aarti', 'Prasad', 'Guided ritual notes'],
      price: pooja.dakshina,
      durationMinutes: 60,
      rating: 4.9,
      reviewsCount: 120,
      imageUrl: pooja.image,
    }));

    const filteredPoojasData = poojasData.filter((pooja) => this.shouldIncludePooja(pooja.name));

    for (const p of filteredPoojasData) {
      let existingPooja = await this.poojaRepository.findOne({ where: { slug: p.slug } });
      const category = categoryMap.get(p.categorySlug);

      if (!existingPooja && category) {
        existingPooja = this.poojaRepository.create({
          name: p.name,
          slug: p.slug,
          shortDescription: p.shortDescription,
          description: p.description,
          benefits: p.benefits,
          includedItems: p.includedItems,
          price: p.price,
          durationMinutes: p.durationMinutes,
          rating: p.rating,
          reviewsCount: p.reviewsCount,
          categoryId: category.id,
        });

        const saved = await this.poojaRepository.save(existingPooja);

        const img = this.imageRepository.create({
          poojaId: saved.id,
          url: p.imageUrl,
          isCover: true,
        });
        await this.imageRepository.save(img);
        this.logger.log(`Seeded Pooja: ${p.name}`);
      }
    }
  }
}
