export interface NumerologyResult {
  fullName: string;
  dateOfBirth: string;
  lifePathNumber: number;
  destinyNumber: number;
  soulUrgeNumber: number;
  personalityNumber: number;
  luckyNumber: number;
  luckyColor: string;
  luckyDay: string;
  rulingPlanet: string;
  summary: string;
  personalityTraits: string[];
  careerSuggestions: string[];
  relationshipAdvice: string;
  luckyDates: number[];
  remedies: string[];
  isPremium?: boolean;
}

export class NumerologyEngine {
  private static pythagoreanMap: Record<string, number> = {
    A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, I: 9,
    J: 1, K: 2, L: 3, M: 4, N: 5, O: 6, P: 7, Q: 8, R: 9,
    S: 1, T: 2, U: 3, V: 4, W: 5, X: 6, Y: 7, Z: 8,
  };

  private static vowels = new Set(['A', 'E', 'I', 'O', 'U']);

  public static reduceToSingleDigit(num: number, preserveMasterNumbers = true): number {
    if (preserveMasterNumbers && (num === 11 || num === 22 || num === 33)) {
      return num;
    }
    while (num > 9) {
      if (preserveMasterNumbers && (num === 11 || num === 22 || num === 33)) {
        return num;
      }
      num = num
        .toString()
        .split('')
        .reduce((sum, digit) => sum + parseInt(digit, 10), 0);
    }
    return num;
  }

  public static calculateLifePath(dob: string): number {
    // Format: YYYY-MM-DD
    const digits = dob.replace(/[^0-9]/g, '');
    const total = digits
      .split('')
      .reduce((acc, curr) => acc + parseInt(curr, 10), 0);
    return this.reduceToSingleDigit(total);
  }

  public static calculateDestiny(name: string): number {
    const cleanName = name.toUpperCase().replace(/[^A-Z]/g, '');
    let total = 0;
    for (const char of cleanName) {
      total += this.pythagoreanMap[char] || 0;
    }
    return this.reduceToSingleDigit(total);
  }

  public static calculateSoulUrge(name: string): number {
    const cleanName = name.toUpperCase().replace(/[^A-Z]/g, '');
    let total = 0;
    for (const char of cleanName) {
      if (this.vowels.has(char)) {
        total += this.pythagoreanMap[char] || 0;
      }
    }
    return this.reduceToSingleDigit(total || 1);
  }

  public static calculatePersonality(name: string): number {
    const cleanName = name.toUpperCase().replace(/[^A-Z]/g, '');
    let total = 0;
    for (const char of cleanName) {
      if (!this.vowels.has(char)) {
        total += this.pythagoreanMap[char] || 0;
      }
    }
    return this.reduceToSingleDigit(total || 1);
  }

  public static getDetailsByNumber(num: number): {
    color: string;
    day: string;
    planet: string;
    summary: string;
    traits: string[];
    careers: string[];
    relationship: string;
    dates: number[];
    remedies: string[];
  } {
    const database: Record<number, any> = {
      1: {
        color: 'Gold & Ruby Orange',
        day: 'Sunday',
        planet: 'Sun (Surya)',
        summary: 'A natural pioneer, leader, and visionary born to initiate transformation.',
        traits: ['Independent', 'Ambitious', 'Courageous', 'Self-Motivated', 'Inventive'],
        careers: ['Executive Leadership', 'Entrepreneurship', 'Politics', 'Inventing', 'Directing'],
        relationship: 'Requires respect and intellectual autonomy from partners. Highly loyal when valued.',
        dates: [1, 10, 19, 28],
        remedies: ['Offer water to Surya at sunrise', 'Wear shades of saffron or gold on Sundays'],
      },
      2: {
        color: 'Silver & Pearl White',
        day: 'Monday',
        planet: 'Moon (Chandra)',
        summary: 'A diplomatic peacemaker, highly intuitive, empathetic, and harmonizing.',
        traits: ['Empathetic', 'Diplomatic', 'Imaginative', 'Cooperative', 'Sensitive'],
        careers: ['Counseling', 'Diplomacy', 'Art & Literature', 'Healing', 'Human Resources'],
        relationship: 'Deeply devoted, affectionate, and thrives in committed harmonious partnerships.',
        dates: [2, 11, 20, 29],
        remedies: ['Practice meditation near serene water bodies', 'Keep a silver coin or wear pearls'],
      },
      3: {
        color: 'Bright Yellow & Amber',
        day: 'Thursday',
        planet: 'Jupiter (Brihaspati)',
        summary: 'The joyful creator, master communicator, inspired by beauty and wisdom.',
        traits: ['Creative', 'Charismatic', 'Expressive', 'Optimistic', 'Spiritual'],
        careers: ['Writing & Journalism', 'Public Speaking', 'Teaching', 'Design & Arts', 'Consultancy'],
        relationship: 'Brings humor and radiance to relationships. Needs intellectual stimulation.',
        dates: [3, 12, 21, 30],
        remedies: ['Chant Brihaspati mantra on Thursdays', 'Incorporate turmeric and yellow in rituals'],
      },
      4: {
        color: 'Electric Blue & Slate Grey',
        day: 'Saturday',
        planet: 'Rahu (North Node)',
        summary: 'The methodical builder, disciplined architect of lasting security and systems.',
        traits: ['Disciplined', 'Organized', 'Steadfast', 'Practical', 'Honest'],
        careers: ['Engineering', 'Architecture', 'Finance & Auditing', 'Law', 'Project Management'],
        relationship: 'Provides deep rock-solid dependability and values traditional family virtues.',
        dates: [4, 13, 22, 31],
        remedies: ['Honor Lord Shiva with sacred water abhishekam', 'Feed birds and stray animals on Saturdays'],
      },
      5: {
        color: 'Emerald Green & Turquoise',
        day: 'Wednesday',
        planet: 'Mercury (Budha)',
        summary: 'The adaptable explorer, sharp thinker, lover of freedom and dynamic adventures.',
        traits: ['Curious', 'Versatile', 'Dynamic', 'Persuasive', 'Adventurous'],
        careers: ['Marketing & Media', 'Travel & Tourism', 'Technology & Trading', 'Public Relations'],
        relationship: 'Spontaneous, exciting, and seeks partners who share intellectual wanderlust.',
        dates: [5, 14, 23],
        remedies: ['Water sacred Tulsi plant daily', 'Wear green tones on Wednesdays for Mercury harmony'],
      },
      6: {
        color: 'Rose Pink & Silky White',
        day: 'Friday',
        planet: 'Venus (Shukra)',
        summary: 'The compassionate caregiver, radiating grace, healing, luxury, and unconditional love.',
        traits: ['Nurturing', 'Artistic', 'Generous', 'Supportive', 'Aesthetic'],
        careers: ['Healthcare & Healing', 'Interior Aesthetics', 'Hospitality', 'Fashion & Luxury', 'Mentoring'],
        relationship: 'Exquisitely romantic, self-sacrificing, and devoted to family serenity.',
        dates: [6, 15, 24],
        remedies: ['Perform Lakshmi Puja with white fragrant flowers on Friday evenings'],
      },
      7: {
        color: 'Mystic Violet & Ocean Blue',
        day: 'Monday / Thursday',
        planet: 'Ketu (South Node)',
        summary: 'The spiritual seeker, profound thinker, mystic philosopher, and analytical researcher.',
        traits: ['Introspective', 'Analytical', 'Mystical', 'Discerning', 'Perceptive'],
        careers: ['Scientific Research', 'Spiritual Philosophy', 'Data Science', 'Psychology', 'Theology'],
        relationship: 'Needs quiet contemplation and spiritual alignment with life partners.',
        dates: [7, 16, 25],
        remedies: ['Practice silent Dhyana (meditation) at dawn', 'Chant Om Namah Shivaya'],
      },
      8: {
        color: 'Deep Navy & Dark Maroon',
        day: 'Saturday',
        planet: 'Saturn (Shani)',
        summary: 'The karmic powerhouse of authority, high material mastery, resilience, and justice.',
        traits: ['Authoritative', 'Resilient', 'Strategic', 'Just', 'Persistent'],
        careers: ['High Corporate Governance', 'Judiciary & Law', 'Real Estate', 'Venture Capital'],
        relationship: 'Takes partnerships very seriously; protects and uplifts loved ones with fierce loyalty.',
        dates: [8, 17, 26],
        remedies: ['Light a mustard oil lamp under a Peepal tree on Saturdays', 'Do selfless charity for the elderly'],
      },
      9: {
        color: 'Crimson Red & Crimson Gold',
        day: 'Tuesday',
        planet: 'Mars (Mangal)',
        summary: 'The universal humanitarian, fierce protector, visionary warrior of dharma and compassion.',
        traits: ['Altruistic', 'Passionate', 'Inspiring', 'Determined', 'Courageous'],
        careers: ['Non-Profit Leadership', 'Military & Defense', 'Social Justice', 'Medicine & Surgery'],
        relationship: 'Warm-hearted, passionate, and fiercely devoted to mutual ideals.',
        dates: [9, 18, 27],
        remedies: ['Chant Hanuman Chalisa on Tuesdays', 'Donate red pulses or blood on auspicious days'],
      },
      11: {
        color: 'Iridescent Silver & Platinum',
        day: 'Monday',
        planet: 'Super-Conscious Moon',
        summary: 'The Master Illuminator, possessing heightened spiritual intuition and psychic insight.',
        traits: ['Intuitive', 'Visionary', 'Inspirational', 'Spiritual Bridge', 'Idealistic'],
        careers: ['Spiritual Leadership', 'Motivational Speaking', 'Metaphysical Arts', 'Visionary Inventions'],
        relationship: 'Deep soulmate connections; radiates transformative spiritual frequency in love.',
        dates: [2, 11, 20, 29],
        remedies: ['Channel intuition into artistic and spiritual service; honor sacred sound vibrations'],
      },
      22: {
        color: 'Deep Gold & Royal Coral',
        day: 'Wednesday / Saturday',
        planet: 'Master Architect of Rahu-Mercury',
        summary: 'The Master Builder, endowed with capacity to materialize grand spiritual ideas on Earth.',
        traits: ['Visionary Realist', 'Master Organizer', 'Limitless Potential', 'Pragmatic Genius'],
        careers: ['Large Scale Philanthropy', 'International Infrastructure', 'Global Organizations'],
        relationship: 'Supports partners in building generational legacy and mutual ascension.',
        dates: [4, 13, 22, 31],
        remedies: ['Direct material prosperity towards constructing temples and communal welfare sanctuaries'],
      },
    };

    return database[num] || database[1];
  }

  public static calculateComplete(name: string, dob: string): NumerologyResult {
    const lifePathNumber = this.calculateLifePath(dob);
    const destinyNumber = this.calculateDestiny(name);
    const soulUrgeNumber = this.calculateSoulUrge(name);
    const personalityNumber = this.calculatePersonality(name);

    // Primary governing vibration
    const details = this.getDetailsByNumber(lifePathNumber);

    return {
      fullName: name,
      dateOfBirth: dob,
      lifePathNumber,
      destinyNumber,
      soulUrgeNumber,
      personalityNumber,
      luckyNumber: this.reduceToSingleDigit(destinyNumber + lifePathNumber, false),
      luckyColor: details.color,
      luckyDay: details.day,
      rulingPlanet: details.planet,
      summary: details.summary,
      personalityTraits: details.traits,
      careerSuggestions: details.careers,
      relationshipAdvice: details.relationship,
      luckyDates: details.dates,
      remedies: details.remedies,
    };
  }
}
