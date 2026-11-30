
import type { CategoryId, Lang } from "./i18n";

export type AssistantReply = {
  text: string;
  showResults: boolean;
};

export interface AssistantProvider {
  opening(category: CategoryId, lang: Lang): string;
  reply(args: {
    category: CategoryId;
    lang: Lang;
    step: number;
    userText: string;
  }): AssistantReply;
}

const openings: Record<CategoryId, Record<Lang, string>> = {
  students: {
    en: "Welcome to Ungal Nanban AI! I can help you find scholarships and educational support. Tell me what kind of educational assistance you are looking for.",
    ta: "உங்கள் நண்பன் AI-க்கு வரவேற்கிறோம்! கல்வி உதவித்தொகைகள் மற்றும் மாணவர் நலத்திட்டங்களைக் கண்டறிய நான் உதவுகிறேன். உங்களுக்கு என்ன கல்வி உதவி தேவை?",
  },
  investment: {
    en: "Welcome! I can help you understand government-backed savings schemes. Let me learn about your savings goal before suggesting suitable options.",
    ta: "வணக்கம்! அரசு ஆதரவு சேமிப்புத் திட்டங்களைப் புரிந்துகொள்ள நான் உதவுகிறேன். பொருத்தமான திட்டங்களைப் பரிந்துரைக்கும் முன் உங்கள் சேமிப்பு இலக்கைப் பற்றித் தெரிந்துகொள்கிறேன்.",
  },
  business: {
    en: "Welcome! I can help you explore government business loans, subsidies and support. Let me understand your business before suggesting options.",
    ta: "வணக்கம்! அரசு தொழில் கடன்கள், மானியங்கள் மற்றும் உதவித் திட்டங்களைக் கண்டறிய நான் உதவுகிறேன். பொருத்தமான உதவியைப் பரிந்துரைக்க உங்கள் தொழிலைப் பற்றித் தெரிந்துகொள்கிறேன்.",
  },
  singleParent: {
    en: "Welcome! I can help you explore government support for families and single parents. I'll ask a few questions so I can identify relevant assistance.",
    ta: "வணக்கம்! குடும்பங்கள் மற்றும் ஒற்றைப் பெற்றோருக்கான அரசு உதவிகளைக் கண்டறிய நான் உதவுகிறேன். உங்களுக்குப் பொருத்தமான உதவியை அறிய சில கேள்விகளைக் கேட்கிறேன்.",
  },
  farmers: {
    en: "Welcome! I can help you explore farming loans, crop insurance, subsidies and farmer welfare schemes. First, let me understand your farming situation.",
    ta: "வணக்கம்! விவசாயக் கடன்கள், பயிர்க் காப்பீடு, மானியங்கள் மற்றும் விவசாய நலத்திட்டங்களைக் கண்டறிய நான் உதவுகிறேன். முதலில் உங்கள் விவசாய நிலைமையைப் பற்றித் தெரிந்துகொள்கிறேன்.",
  },
};

const questions: Record<CategoryId, Record<Lang, string[]>> = {
  students: {
    en: [
      "Certainly. Which district in Tamil Nadu are you from?",
      "What are you currently studying? Please mention your course or class and whether you are studying in school, college or postgraduate education.",
      "Approximately, what is your family's annual income? You can share a range or say that you are not sure.",
    ],
    ta: [
      "நிச்சயமாக உதவுகிறேன். நீங்கள் தமிழ்நாட்டில் எந்த மாவட்டத்தைச் சேர்ந்தவர்?",
      "தற்போது என்ன படிக்கிறீர்கள்? உங்கள் வகுப்பு அல்லது படிப்பு, பள்ளி அல்லது கல்லூரி விவரத்தைக் கூறுங்கள்.",
      "உங்கள் குடும்பத்தின் ஆண்டு வருமானம் தோராயமாக எவ்வளவு? ஒரு வரம்பைக் கூறலாம் அல்லது தெரியவில்லை என்றும் சொல்லலாம்.",
    ],
  },
  investment: {
    en: [
      "What is your main savings goal: long-term savings, retirement, a child's future, or something else?",
      "Approximately how much would you like to save or invest? You can give a monthly amount or a one-time amount.",
      "How long do you plan to keep this money invested: less than 5 years, 5–10 years, or more than 10 years?",
    ],
    ta: [
      "உங்கள் முக்கிய சேமிப்பு இலக்கு என்ன? நீண்டகால சேமிப்பு, ஓய்வுக்காலம், குழந்தையின் எதிர்காலம் அல்லது வேறு ஏதாவது?",
      "தோராயமாக எவ்வளவு சேமிக்க அல்லது முதலீடு செய்ய விரும்புகிறீர்கள்? மாதத் தொகையாகவோ ஒருமுறை செலுத்தும் தொகையாகவோ கூறலாம்.",
      "எவ்வளவு காலம் இந்தப் பணத்தைச் சேமிக்க விரும்புகிறீர்கள்? 5 ஆண்டுகளுக்குக் குறைவா, 5–10 ஆண்டுகளா அல்லது 10 ஆண்டுகளுக்கு மேலா?",
    ],
  },
  business: {
    en: [
      "Are you planning to start a new business, or do you already run a business and want to expand it?",
      "What type of business are you planning or running? For example, a shop, manufacturing unit, agriculture-related business or service.",
      "Which district is the business located in, and approximately how much funding do you need?",
    ],
    ta: [
      "புதிய தொழில் தொடங்கத் திட்டமிடுகிறீர்களா அல்லது ஏற்கனவே உள்ள தொழிலை விரிவுபடுத்த விரும்புகிறீர்களா?",
      "எந்த வகையான தொழில் செய்ய விரும்புகிறீர்கள் அல்லது செய்து வருகிறீர்கள்? உதாரணமாக, கடை, உற்பத்தி, விவசாயம் சார்ந்த தொழில் அல்லது சேவைத் தொழில்.",
      "உங்கள் தொழில் எந்த மாவட்டத்தில் உள்ளது? தோராயமாக எவ்வளவு நிதி உதவி தேவை?",
    ],
  },
  singleParent: {
    en: [
      "Which district in Tamil Nadu do you currently live in?",
      "How many children are in your care, and what are their approximate age ranges?",
      "What support would be most helpful right now: financial assistance, education support, housing, pension or another type of help?",
    ],
    ta: [
      "தற்போது தமிழ்நாட்டில் எந்த மாவட்டத்தில் வசிக்கிறீர்கள்?",
      "உங்கள் பராமரிப்பில் எத்தனை குழந்தைகள் உள்ளனர்? அவர்களின் வயது தோராயமாக என்ன?",
      "தற்போது எந்த உதவி உங்களுக்கு மிகவும் தேவை? நிதி உதவி, கல்வி உதவி, வீட்டு வசதி, ஓய்வூதியம் அல்லது வேறு ஏதாவது?",
    ],
  },
  farmers: {
    en: [
      "Which district and area is your farm located in?",
      "Do you own the agricultural land, lease it, or cultivate land belonging to someone else?",
      "What crops do you grow, and what support are you mainly looking for: crop loans, insurance, subsidies, equipment or income support?",
    ],
    ta: [
      "உங்கள் விவசாய நிலம் எந்த மாவட்டம் மற்றும் பகுதியில் உள்ளது?",
      "விவசாய நிலம் உங்கள் பெயரில் உள்ளதா, குத்தகைக்கு எடுத்துள்ளீர்களா அல்லது வேறு ஒருவரின் நிலத்தில் விவசாயம் செய்கிறீர்களா?",
      "என்ன பயிர்கள் பயிரிடுகிறீர்கள்? பயிர்க் கடன், காப்பீடு, மானியம், உபகரணங்கள் அல்லது வருமான உதவி — எது முக்கியமாகத் தேவை?",
    ],
  },
};

const done: Record<Lang, string> = {
  en: "Thank you. I have enough information to start checking relevant schemes for your situation. I'll now look at possible options. Please remember that these are preliminary matches, not confirmed eligibility. The relevant department makes the final decision after verifying your application.",
  ta: "நன்றி. உங்களுக்குப் பொருத்தமான திட்டங்களைத் தேடத் தேவையான தகவல்கள் கிடைத்துள்ளன. இப்போது சாத்தியமான திட்டங்களைப் பார்க்கிறேன். இவை ஆரம்பகட்டப் பொருத்தங்கள் மட்டுமே; உறுதியான தகுதி அல்ல. உங்கள் விண்ணப்பத்தைச் சரிபார்த்த பிறகே சம்பந்தப்பட்ட துறை இறுதி முடிவை எடுக்கும்.",
};

export const guidedAssistant: AssistantProvider = {
  opening: (category, lang) => openings[category][lang],

  reply: ({ category, lang, step }) => {
    const nextQuestion = questions[category][lang][step];

    if (nextQuestion) {
      return {
        text: nextQuestion,
        showResults: false,
      };
    }

    return {
      text: done[lang],
      showResults: true,
    };
  },
};
