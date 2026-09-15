export interface ZodiacSignInfo {
  name: string;
  symbol: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  ruler: string;
  startDate: string;
  endDate: string;
  traits: string[];
}

export interface DailyHoroscope {
  sign: string;
  date: string;
  summary: string;
  loveRating: number;
  careerRating: number;
  healthRating: number;
  moneyRating: number;
  luckyNumber: number;
  luckyColor: string;
  luckyTime: string;
}

export class HoroscopeEngine {
  public static readonly ZODIAC_SIGNS: Record<string, ZodiacSignInfo> = {
    Aries: {
      name: 'Aries',
      symbol: '♈ The Ram',
      element: 'Fire',
      ruler: 'Mars (Mangal)',
      startDate: 'Mar 21',
      endDate: 'Apr 19',
      traits: ['Courageous', 'Passionate', 'Direct', 'Energetic', 'Pioneering'],
    },
    Taurus: {
      name: 'Taurus',
      symbol: '♉ The Bull',
      element: 'Earth',
      ruler: 'Venus (Shukra)',
      startDate: 'Apr 20',
      endDate: 'May 20',
      traits: ['Dependable', 'Patient', 'Sensual', 'Determined', 'Loyal'],
    },
    Gemini: {
      name: 'Gemini',
      symbol: '♊ The Twins',
      element: 'Air',
      ruler: 'Mercury (Budha)',
      startDate: 'May 21',
      endDate: 'Jun 20',
      traits: ['Curious', 'Witty', 'Adaptable', 'Eloquent', 'Intellectual'],
    },
    Cancer: {
      name: 'Cancer',
      symbol: '♋ The Crab',
      element: 'Water',
      ruler: 'Moon (Chandra)',
      startDate: 'Jun 21',
      endDate: 'Jul 22',
      traits: ['Intuitive', 'Nurturing', 'Protective', 'Empathetic', 'Devoted'],
    },
    Leo: {
      name: 'Leo',
      symbol: '♌ The Lion',
      element: 'Fire',
      ruler: 'Sun (Surya)',
      startDate: 'Jul 23',
      endDate: 'Aug 22',
      traits: ['Generous', 'Charismatic', 'Noble', 'Confident', 'Warm-hearted'],
    },
    Virgo: {
      name: 'Virgo',
      symbol: '♍ The Maiden',
      element: 'Earth',
      ruler: 'Mercury (Budha)',
      startDate: 'Aug 23',
      endDate: 'Sep 22',
      traits: ['Analytical', 'Meticulous', 'Helpful', 'Pure', 'Practical'],
    },
    Libra: {
      name: 'Libra',
      symbol: '♎ The Scales',
      element: 'Air',
      ruler: 'Venus (Shukra)',
      startDate: 'Sep 23',
      endDate: 'Oct 22',
      traits: ['Diplomatic', 'Harmonious', 'Aesthetic', 'Fair', 'Charming'],
    },
    Scorpio: {
      name: 'Scorpio',
      symbol: '♏ The Scorpion',
      element: 'Water',
      ruler: 'Mars & Ketu',
      startDate: 'Oct 23',
      endDate: 'Nov 21',
      traits: ['Intense', 'Magnetic', 'Transformative', 'Perceptive', 'Loyal'],
    },
    Sagittarius: {
      name: 'Sagittarius',
      symbol: '♐ The Archer',
      element: 'Fire',
      ruler: 'Jupiter (Brihaspati)',
      startDate: 'Nov 22',
      endDate: 'Dec 21',
      traits: ['Philosophical', 'Optimistic', 'Free-spirited', 'Honest', 'Generous'],
    },
    Capricorn: {
      name: 'Capricorn',
      symbol: '♑ The Sea-Goat',
      element: 'Earth',
      ruler: 'Saturn (Shani)',
      startDate: 'Dec 22',
      endDate: 'Jan 19',
      traits: ['Ambitious', 'Disciplined', 'Wise', 'Pragmatic', 'Patient'],
    },
    Aquarius: {
      name: 'Aquarius',
      symbol: '♒ The Water-Bearer',
      element: 'Air',
      ruler: 'Saturn & Rahu',
      startDate: 'Jan 20',
      endDate: 'Feb 18',
      traits: ['Visionary', 'Humanitarian', 'Original', 'Independent', 'Progressive'],
    },
    Pisces: {
      name: 'Pisces',
      symbol: '♓ The Fish',
      element: 'Water',
      ruler: 'Jupiter (Brihaspati)',
      startDate: 'Feb 19',
      endDate: 'Mar 20',
      traits: ['Compassionate', 'Mystic', 'Artistic', 'Soulful', 'Intuitive'],
    },
  };

  private static compatibilityMatrix: Record<string, Record<string, number>> = {
    Aries: { Aries: 75, Taurus: 60, Gemini: 85, Cancer: 50, Leo: 95, Virgo: 55, Libra: 85, Scorpio: 70, Sagittarius: 95, Capricorn: 55, Aquarius: 85, Pisces: 60 },
    Taurus: { Aries: 60, Taurus: 85, Gemini: 65, Cancer: 92, Leo: 70, Virgo: 90, Libra: 80, Scorpio: 88, Sagittarius: 55, Capricorn: 95, Aquarius: 60, Pisces: 90 },
    Gemini: { Aries: 85, Taurus: 65, Gemini: 75, Cancer: 60, Leo: 88, Virgo: 75, Libra: 92, Scorpio: 65, Sagittarius: 85, Capricorn: 60, Aquarius: 95, Pisces: 70 },
    Cancer: { Aries: 50, Taurus: 92, Gemini: 60, Cancer: 85, Leo: 75, Virgo: 88, Libra: 65, Scorpio: 96, Sagittarius: 60, Capricorn: 85, Aquarius: 65, Pisces: 95 },
    Leo: { Aries: 95, Taurus: 70, Gemini: 88, Cancer: 75, Leo: 80, Virgo: 65, Libra: 90, Scorpio: 75, Sagittarius: 96, Capricorn: 65, Aquarius: 88, Pisces: 70 },
    Virgo: { Aries: 55, Taurus: 90, Gemini: 75, Cancer: 88, Leo: 65, Virgo: 80, Libra: 75, Scorpio: 88, Sagittarius: 60, Capricorn: 95, Aquarius: 68, Pisces: 88 },
    Libra: { Aries: 85, Taurus: 80, Gemini: 92, Cancer: 65, Leo: 90, Virgo: 75, Libra: 82, Scorpio: 72, Sagittarius: 90, Capricorn: 70, Aquarius: 95, Pisces: 80 },
    Scorpio: { Aries: 70, Taurus: 88, Gemini: 65, Cancer: 96, Leo: 75, Virgo: 88, Libra: 72, Scorpio: 88, Sagittarius: 70, Capricorn: 90, Aquarius: 72, Pisces: 95 },
    Sagittarius: { Aries: 95, Taurus: 55, Gemini: 85, Cancer: 60, Leo: 96, Virgo: 60, Libra: 90, Scorpio: 70, Sagittarius: 85, Capricorn: 72, Aquarius: 92, Pisces: 75 },
    Capricorn: { Aries: 55, Taurus: 95, Gemini: 60, Cancer: 85, Leo: 65, Virgo: 95, Libra: 70, Scorpio: 90, Sagittarius: 72, Capricorn: 88, Aquarius: 75, Pisces: 85 },
    Aquarius: { Aries: 85, Taurus: 60, Gemini: 95, Cancer: 65, Leo: 88, Virgo: 68, Libra: 95, Scorpio: 72, Sagittarius: 92, Capricorn: 75, Aquarius: 85, Pisces: 80 },
    Pisces: { Aries: 60, Taurus: 90, Gemini: 70, Cancer: 95, Leo: 70, Virgo: 88, Libra: 80, Scorpio: 95, Sagittarius: 75, Capricorn: 85, Aquarius: 80, Pisces: 90 },
  };

  public static getDailyHoroscope(signName: string): DailyHoroscope {
    const validSign = this.ZODIAC_SIGNS[signName] ? signName : 'Gemini';
    const today = new Date().toISOString().split('T')[0];

    const summaries: Record<string, string> = {
      Aries: 'High cosmic vitality surrounds your initiatives today. Channel spontaneous passion into structured execution for breakthroughs.',
      Taurus: 'Financial stability and serene domestic moments take precedence. An auspicious alignment favors long-term commitments.',
      Gemini: 'A great day for communication and new ideas. Focus on your goals and stay positive. Financial gains are indicated. Spend time with family in the evening.',
      Cancer: 'Emotional intuition is heightened today. Trust your inner promptings in personal matters; profound healing is taking place.',
      Leo: 'Your solar radiance inspires associates and friends. Leadership opportunities arise naturally—embrace them with grace.',
      Virgo: 'Meticulous attention to practical details brings outstanding outcomes in work and well-being. Order clears mental clutter.',
      Libra: 'Harmony and aesthetic appreciation flourish. Important relationship discussions reach mutually beneficial resolution.',
      Scorpio: 'Transformative energy dissolves past hesitations. Deep insights illuminate questions about your future spiritual path.',
      Sagittarius: 'Optimistic horizons expand before you. A creative or philosophical venture receives favorable celestial momentum.',
      Capricorn: 'Steadfast perseverance yields tangible results. Senior mentors appreciate your discipline and dedication.',
      Aquarius: 'Original thinking solves a long-standing challenge. Community engagements and visionary collaborations thrive.',
      Pisces: 'Creative imagination and spiritual tranquility blend harmoniously. Meditation and artistic expression bring boundless bliss.',
    };

    const luckyColors: Record<string, string> = {
      Aries: 'Crimson Red',
      Taurus: 'Emerald Green',
      Gemini: 'Vibrant Green',
      Cancer: 'Pearl White',
      Leo: 'Royal Gold',
      Virgo: 'Sapphire Blue',
      Libra: 'Pastel Rose',
      Scorpio: 'Deep Maroon',
      Sagittarius: 'Bright Yellow',
      Capricorn: 'Charcoal Grey',
      Aquarius: 'Electric Cyan',
      Pisces: 'Sea Green',
    };

    return {
      sign: validSign,
      date: today,
      summary: summaries[validSign] || summaries['Gemini'],
      loveRating: 5,
      careerRating: 4,
      healthRating: 5,
      moneyRating: 4,
      luckyNumber: (validSign.length % 9) + 1,
      luckyColor: luckyColors[validSign] || 'Gold',
      luckyTime: '11:00 AM',
    };
  }

  public static checkCompatibility(sign1: string, sign2: string) {
    const s1 = this.ZODIAC_SIGNS[sign1] ? sign1 : 'Aries';
    const s2 = this.ZODIAC_SIGNS[sign2] ? sign2 : 'Leo';

    const percentage = this.compatibilityMatrix[s1]?.[s2] || 80;

    let verdict = 'Harmonious Match';
    let description = 'Strong celestial resonance and deep intuitive understanding between these two signs.';

    if (percentage >= 90) {
      verdict = 'Cosmic Soulmates';
      description = 'An extraordinary connection blessed with mutual devotion, boundless joy, and lasting growth.';
    } else if (percentage >= 80) {
      verdict = 'Excellent Match';
      description = 'Great synergy of elements and complementary outlooks on life and spiritual journey.';
    } else if (percentage >= 70) {
      verdict = 'Good Compatibility';
      description = 'With mutual respect and honest communication, this bond evolves with steady beauty.';
    } else {
      verdict = 'Dynamic Growth Match';
      description = 'Different perspectives offer valuable lessons and karmic balance when patience is practiced.';
    }

    return {
      sign1: s1,
      sign2: s2,
      percentage,
      verdict,
      description,
    };
  }
}
