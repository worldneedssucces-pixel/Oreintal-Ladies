import { GymPackage, HairPricing, Review, DayTiming } from './types';

import logoUrl from '../images/logo.PNG';
import image1Url from '../images/image 1.PNG';
import image2Url from '../images/image 2.PNG';
import image4Url from '../images/image 4.PNG';

export const BUSINESS_INFO = {
  name: 'Oriental Fitness GYM & Salon',
  tagline: 'Exclusive Ladies-Only Fitness & Beauty Sanctuary',
  address: 'Plot R 354, Federal B Area Block 16 Gulberg Town, Karachi, Pakistan',
  plusCode: 'W3PH+RF Gulberg Town, Karachi, Pakistan',
  contactPhone: '03198607739',
  contactDisplay: '0319-8607739',
  instagram: 'https://www.instagram.com/oriental_fitness_gym__saloon/',
  facebook: 'https://www.facebook.com/profile.php?id=61588646590117&ref=PROFILE_EDIT_xav_ig_profile_page_web#',
  whatsappBase: 'https://wa.me/923198607739',
};

export const OPERATING_HOURS: DayTiming[] = [
  { day: 'Monday', open: '08:30', close: '21:00', isOpen: true },
  { day: 'Tuesday', open: '08:30', close: '21:30', isOpen: true },
  { day: 'Wednesday', open: '08:30', close: '21:00', isOpen: true },
  { day: 'Thursday', open: '08:30', close: '21:00', isOpen: true },
  { day: 'Friday', open: '08:30', close: '21:00', isOpen: true },
  { day: 'Saturday', open: '08:30', close: '21:00', isOpen: true },
  { day: 'Sunday', open: '15:30', close: '17:00', isOpen: true },
];

export const GYM_PACKAGES: GymPackage[] = [
  {
    id: 'pkg-1',
    name: 'Package One',
    tagline: 'Full Treadmill Experience',
    duration: '30 min Exercise + 30 min Machines',
    physicalExercise: ['Zumba', 'Aerobics', 'Yoga', 'Meditation'],
    machineWorkout: ['Full Access to Weight Machines', 'Treadmill Included'],
    hasTreadmill: true,
    features: ['Professional female trainers', 'Clean & safe environment', 'Premium cardio access', 'Custom workout tracking'],
  },
  {
    id: 'pkg-2',
    name: 'Package Two',
    tagline: 'Essential Cardio & Strength',
    duration: '30 min Exercise + 30 min Machines',
    physicalExercise: ['Zumba', 'Aerobics', 'Yoga', 'Meditation'],
    machineWorkout: ['Full Access to Weight Machines', 'No Treadmill Access'],
    hasTreadmill: false,
    features: ['Female-only training floor', 'Group class enrollment', 'Strength equipment access', 'Locker facilities'],
  },
  {
    id: 'pkg-3',
    name: 'Package Three',
    tagline: 'Flexible Classes Option',
    duration: '30 min Daily Classes',
    physicalExercise: ['Zumba', 'Aerobics', 'Yoga', 'Meditation'],
    machineWorkout: ['No machine access included'],
    hasTreadmill: false,
    features: ['Guided group sessions', 'Motivational female trainer', 'Ideal for busy schedules', 'Focus on flexibility & heart health'],
  },
  {
    id: 'pkg-4',
    name: 'Package Four',
    tagline: 'Smart Weight Loss Package',
    duration: '80-Day Complete Schedule',
    physicalExercise: ['Zumba', 'Aerobics', 'Yoga', 'Meditation'],
    machineWorkout: ['Personalized Cardio & Strength Slots'],
    hasTreadmill: true,
    features: ['80-day tailored routine', 'Daily check-ins & progress charts', 'Custom weight loss targets', 'Dedicated trainer mentorship'],
  },
];

export const TREADMILL_ADDONS = [
  { time: 'none', label: 'No Add-on', price: 0 },
  { time: '10min', label: '10 min daily add-on', price: 1000 },
  { time: '20min', label: '20 min daily add-on', price: 2000 },
];

export const SALON_TREATMENTS = [
  { name: 'Nanoplasty', description: 'Ultimate hair smoothing treatment that restores nutrients, leaving hair sleek, glossy, and entirely frizz-free.' },
  { name: 'Keratin', description: 'Deep protein therapy designed to eliminate frizz, restore hair fiber strength, and add rich, glossy shine.' },
  { name: 'Botox Hair Treatment', description: 'Anti-aging hair treatment that deeply hydrates, repairs damaged cuticles, and pumps volume and silky softness.' },
  { name: 'Protein Therapy', description: 'Essential protein infusion to build back bonds in chemically treated, heat-damaged, or brittle hair.' },
  { name: 'Extenso Treatment', description: 'Achieve perfectly straight, silky, and easy-to-manage hair with premium hair re-bonding smoothing tech.' },
];

export const SALON_HAIR_PRICING: HairPricing[] = [
  { length: 'Short', price: 5000 },
  { length: 'Neck', price: 6000 },
  { length: 'Shoulder', price: 7000 },
  { length: 'Long', price: 10000 },
  { length: 'Very Long', price: 14000 },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Anoosha lateef',
    rating: 5,
    text: "If you're looking for a gym with a positive vibe and great facilities, Oriental fitness is the place to be! The gym is always clean, and the staff does a great job maintaining the equipment. The trainer is encouraging, and there’s a real sense of community among the members. I’ve seen incredible progress in my fitness since joining. Definitely worth it!",
  },
  {
    id: 'rev-2',
    author: 'maria khan',
    rating: 5,
    text: "One of the best gyms I’ve trained at. The gym is clean, well-equipped, and not overcrowded. Trainers are knowledgeable and guide you properly according to your fitness goals. Overall, a great experience—worth it!",
  },
  {
    id: 'rev-3',
    author: 'Fouqia Malik',
    rating: 5,
    text: 'The gym environment is very nice and motivating. The trainer is well-trained and gives proper guidance. The staff is polite and helpful. I highly recommended this gym.',
  },
  {
    id: 'rev-4',
    author: 'Jawairia Shoaib',
    rating: 5,
    text: "Been going to this gym for 2 months now and honestly ,it's a game changer . Clean environment ,decent crowd, and staff is super friendly ,and the prices are pretty ok.",
  },
  {
    id: 'rev-5',
    author: 'Farah Ghayas',
    rating: 5,
    text: 'Appriciate its freindly staff & variety of classes to help improve fitness & health👍👍 …',
  },
  {
    id: 'rev-6',
    author: 'Maryam Khan',
    rating: 5,
    text: 'Clean, well-equipped, and friendly staff. Great for beginners and Top-notch equipment and trainers. Great atmosphere. Expert trainers and customized plans. Highly recommended.',
  },
  {
    id: 'rev-7',
    author: 'Al Nafeesadv',
    rating: 5,
    text: 'Alhamdulillah great experience ❤️ supporting staff, safe environment.... Recommended 👍 👍 👍 💙 …',
  },
];

export const GALLERY_IMAGES = [
  {
    src: image1Url,
    alt: 'Cardio Workout Zone with Treadmills & Weights',
    caption: 'Modern Cardio and Machine Zone',
  },
  {
    src: image2Url,
    alt: 'Quiet boutique environment with green plant wall accents',
    caption: 'Cozy Yoga and Strength Space',
  },
  {
    src: image4Url,
    alt: 'Luxury salon setup with premium hair care formulas',
    caption: 'Hair Spa and Nanoplasty Corner',
  }
];

export const LOGO_IMAGE = logoUrl;
