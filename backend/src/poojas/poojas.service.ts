import { Injectable, OnModuleInit, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pooja } from './entities/pooja.entity';
import { PoojaCategory } from './entities/pooja-category.entity';
import { PoojaImage } from './entities/pooja-image.entity';

@Injectable()
export class PoojasService implements OnModuleInit {
  private readonly logger = new Logger(PoojasService.name);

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

    return qb.getMany();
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
        name: 'Ganesha Puja',
        slug: 'ganesha-puja',
        categorySlug: 'ganesh-chaturthi',
        price: 1499,
        durationMinutes: 60,
        rating: 4.9,
        reviewsCount: 120,
        shortDescription: 'Invoke Lord Ganesha’s blessings for success, prosperity and removal of obstacles.',
        description: 'Ganesha Puja is traditionally performed before beginning any new auspicious endeavor. Lord Ganesha eliminates obstacles and brings intellect, wisdom, and auspicious vibrations to your home.',
        benefits: ['Removes all obstacles in career & education', 'Brings peace and positive energy', 'Auspicious beginnings for new projects'],
        includedItems: ['Complete Puja Samagri Kit', 'Vedic Mantra Chanting & Havan', 'Prasad Blessing & Raksha Sutra'],
        imageUrl: 'https://images.unsplash.com/photo-1567591974584-f1832dfbf5f2?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: 'Navagraha Shanti Puja',
        slug: 'navagraha-shanti-puja',
        categorySlug: 'dosha-nivaran',
        price: 2499,
        durationMinutes: 90,
        rating: 4.7,
        reviewsCount: 85,
        shortDescription: 'Harmonize the nine celestial planets to nullify malefic planetary positions.',
        description: 'Navagraha Shanti Puja pacifies all nine planetary deities. It neutralizes planetary doshas in your horoscope and restores cosmic harmony and vitality in personal life.',
        benefits: ['Reduces malefic planetary influences', 'Promotes health, prosperity, and mental peace', 'Clears career hurdles'],
        includedItems: ['Navagraha Yantra Puja', '9 Sacred Planet Grains & Samagri', 'Detailed Planetary Mantra Japa'],
        imageUrl: 'https://images.unsplash.com/photo-1609803384069-1cac591e604f?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: 'Sai Baba Puja',
        slug: 'sai-baba-puja',
        categorySlug: 'festivals',
        price: 1199,
        durationMinutes: 45,
        rating: 4.8,
        reviewsCount: 92,
        shortDescription: 'Express devotion and receive miraculous blessings of peace and faith.',
        description: 'Perform Sai Baba Puja on Thursdays or special occasions to experience profound inner peace, healing, and guidance in times of uncertainty.',
        benefits: ['Inner healing and emotional relief', 'Fulfills righteous wishes', 'Deepens faith and devotion'],
        includedItems: ['Kakad Aarti Chanting', 'Sweet Bhog Offering', 'Sai Satcharitra Path Snippet'],
        imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: 'Maha Rudrabhishek',
        slug: 'maha-rudrabhishek',
        categorySlug: 'dosha-nivaran',
        price: 2999,
        durationMinutes: 120,
        rating: 4.9,
        reviewsCount: 150,
        shortDescription: 'Grand Shiva Abhishekam using sacred panchamrit and bilva leaves.',
        description: 'Maha Rudrabhishek is the most revered Vedic ritual to Lord Shiva. It washes away negative karma, shields the family from chronic illnesses, and grants spiritual liberation.',
        benefits: ['Removes severe health & emotional distress', 'Neutralizes negative energy and evil eye', 'Bestows longevity and spiritual ascension'],
        includedItems: ['Panchamrit Abhishekam (Milk, Curd, Ghee, Honey, Sugar)', '108 Bilva Patra Archana', 'Laghu Rudra Mantra Japa by Acharya'],
        imageUrl: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: 'Lakshmi Puja',
        slug: 'lakshmi-puja',
        categorySlug: 'festivals',
        price: 2199,
        durationMinutes: 60,
        rating: 4.9,
        reviewsCount: 110,
        shortDescription: 'Welcome Goddess Lakshmi for enduring wealth, opulence, and financial security.',
        description: 'Lakshmi Puja invokes Goddess Mahalakshmi into commercial establishments and domestic shrines to remove financial blockages and ensure sustainable prosperity.',
        benefits: ['Attracts wealth and business expansion', 'Clears financial debts and stagnancy', 'Ensures domestic bliss and abundance'],
        includedItems: ['Sri Suktam & Kanakadhara Stotram Path', 'Lotus Flower & Kesar Akshat Offering', 'Lakshmi Coin Blessing'],
        imageUrl: 'https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: 'Vastu Shanti Puja',
        slug: 'vastu-shanti-puja',
        categorySlug: 'griha-pravesh',
        price: 2799,
        durationMinutes: 90,
        rating: 4.8,
        reviewsCount: 76,
        shortDescription: 'Rectify structural vastu doshas and cleanse dwelling spaces.',
        description: 'Vastu Shanti Puja aligns the five cardinal elements (Pancha Bhoota) within residential or commercial premises, nullifying negative geo-stresses.',
        benefits: ['Balances elemental energies in your property', 'Restores peace and health among residents', 'Brings prosperity to new premises'],
        includedItems: ['Vastu Purusha Mandala Archana', 'Havan for Dikpalas', 'Purifying Ganga Jal Sprinkling Ritual'],
        imageUrl: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=600&q=80',
      },
    ];

    for (const p of poojasData) {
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
