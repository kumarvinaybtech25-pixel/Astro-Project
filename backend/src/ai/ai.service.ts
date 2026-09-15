import { Injectable, Logger } from '@nestjs/common';
import { NumerologyEngine } from '../numerology/numerology.engine';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  getQuickPrompts() {
    return [
      { id: 'life-path', label: 'Life Path', prompt: 'What is my Life Path number and what does it reveal about my destiny?' },
      { id: 'destiny', label: 'Destiny', prompt: 'How does my Destiny Number influence my career and soul purpose?' },
      { id: 'lucky-number', label: 'Lucky Number', prompt: 'What are my lucky numbers and most auspicious days this year?' },
      { id: 'lucky-color', label: 'Lucky Color', prompt: 'Which colors harmonize with my cosmic energy and planetary ruler?' },
      { id: 'career', label: 'Career', prompt: 'What professional domains bring the highest spiritual and financial success for me?' },
      { id: 'compatibility', label: 'Compatibility', prompt: 'How does numerology analyze soul compatibility in relationships?' },
    ];
  }

  async generateResponse(params: {
    message: string;
    userName?: string;
    dob?: string;
    history?: ChatMessage[];
  }): Promise<{ reply: string; suggestedQuestions: string[] }> {
    const text = params.message.toLowerCase();
    const name = params.userName || 'Seeker';

    // If user provided birth date, calculate their numbers for personalized guidance
    let userNumbers = '';
    if (params.dob) {
      try {
        const result = NumerologyEngine.calculateComplete(name, params.dob);
        userNumbers = `Based on your birth date (${params.dob}), your Life Path Number is ${result.lifePathNumber} ruled by ${result.rulingPlanet}. Your Destiny Number is ${result.destinyNumber} and your primary Lucky Color is ${result.luckyColor}. `;
      } catch (e) {
        // DOB parse fallback
      }
    }

    let reply = '';
    let suggestions: string[] = [
      'Tell me more about my career path',
      'What are my lucky gemstones?',
      'How to book a consultation with an expert?',
    ];

    if (text.includes('life path') || text.includes('birth date') || text.includes('dob')) {
      reply = `${userNumbers || ''}Your Life Path Number represents the core journey of your soul in this lifetime. It highlights the natural talents you possess and the karmic lessons designed for your evolution. For precise calculations, enter your birth date in our free Shiva Numerology tool on the homepage or book a personalized reading with our verified numerologists!`;
      suggestions = ['What is my Destiny Number?', 'Which Puja harmonizes my planets?', 'Talk to Dr. Arvind Sharma'];
    } else if (text.includes('lucky') || text.includes('color') || text.includes('number')) {
      reply = `${userNumbers || ''}Every vibration corresponds to cosmic light frequencies. Wearing your lucky colors—such as warm gold, emerald green, or pristine pearl—aligns your aura with auspicious planetary transits. Auspicious days and dates amplify positive intentions when undertaking new ventures.`;
      suggestions = ['How to rectify planetary doshas?', 'Book Navagraha Shanti Puja', 'Check daily horoscope'];
    } else if (text.includes('career') || text.includes('job') || text.includes('business') || text.includes('money')) {
      reply = `In Vedic numerology, financial vitality flows when your career resonates with your governing planet. Leaders ruled by 1 excel in pioneering enterprises, while numbers 4 and 8 build lasting institutional legacies. If you are experiencing stagnation, a Vastu Shanti or Lakshmi Puja can dissolve environmental and karmic blockages.`;
      suggestions = ['Explore Pooja Services', 'Learn about Lakshmi Puja', 'Consult a Vastu Specialist'];
    } else if (text.includes('puja') || text.includes('pooja') || text.includes('pujari')) {
      reply = `AstroSeva connects you with highly learned Vedic Pujaris from Kashi, Ujjain, and Haridwar. You can choose from authentic rituals such as Ganesha Puja (for obstacle removal), Maha Rudrabhishek (for Shiva’s divine grace), and Navagraha Shanti. Each pooja includes pure samagri and can be performed at your home or joined online with live sankalpam.`;
      suggestions = ['Book Ganesha Puja', 'Book Maha Rudrabhishek', 'View all 34 Poojas'];
    } else if (text.includes('expert') || text.includes('consult') || text.includes('astrologer') || text.includes('call')) {
      reply = `Our panel of verified Astrologers, Numerologists, and Vastu Masters are available for instant live video and audio consultations starting from just ₹19/minute. You can browse Dr. Arvind Sharma, Neha Rao, and Pandit Ramesh Ji on the Live Consultations page.`;
      suggestions = ['Browse Live Experts', 'Check available slots', 'Start a consultation'];
    } else {
      reply = `Namaste ${name}! 🙏 I am your Shiva Numerology AI spiritual guide. I can decode your sacred numbers (Life Path, Destiny, Soul Urge), recommend auspicious poojas, explain planetary remedies, and connect you with verified Acharyas and Astrologers on AstroSeva. How may I assist your spiritual journey today?`;
    }

    return {
      reply,
      suggestedQuestions: suggestions,
    };
  }
}
