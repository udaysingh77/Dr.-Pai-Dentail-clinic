
import React from 'react';
import { 
  Stethoscope, 
  Trash2, 
  Smile, 
  Sparkles, 
  Zap, 
  Activity, 
  UserRound, 
  ShieldCheck, 
  HeartHandshake, 
  Clock, 
  MapPin 
} from 'lucide-react';
import { Service, Testimonial, FAQItem, GalleryImage } from './types';

export const SERVICES: Service[] = [
  {
    id: 'preventive',
    title: 'Preventive Dentistry',
    description: 'Regular check-ups, cleanings, and fluoride treatments to keep your smile healthy and prevent future issues.',
    icon: 'ShieldCheck'
  },
  {
    id: 'extractions',
    title: 'Tooth Extractions & Wisdom Tooth Care',
    description: 'Expert, gentle extractions of damaged or impacted wisdom teeth with minimal discomfort.',
    icon: 'Trash2'
  },
  {
    id: 'implants',
    title: 'Dental Implants & Prosthetics',
    description: 'Permanent solutions for missing teeth using state-of-the-art implant technology and natural-looking prosthetics.',
    icon: 'Stethoscope'
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    description: 'Veneers, teeth whitening, and smile design to help you achieve the confident smile you have always wanted.',
    icon: 'Sparkles'
  },
  {
    id: 'laser',
    title: 'Laser Dentistry',
    description: 'Modern, minimally invasive treatments for gum disease and soft tissue procedures using advanced laser technology.',
    icon: 'Zap'
  },
  {
    id: 'root-canal',
    title: 'Root Canal & Restorative Care',
    description: 'Pain-free root canal treatments and high-quality crowns or fillings to save and restore your natural teeth.',
    icon: 'Activity'
  },
  {
    id: 'orthodontic',
    title: 'Orthodontic Consultation',
    description: 'Expert advice on braces and clear aligners to straighten your teeth and improve your bite.',
    icon: 'Smile'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    quote: 'Professional, warm staff and Dr. Pai is extremely patient. She explains everything so clearly!',
    rating: 5
  },
  {
    id: '2',
    name: 'Anita Deshpande',
    quote: 'Perfect wisdom tooth extractions. I was terrified, but the procedure was surprisingly quick and painless.',
    rating: 5
  },
  {
    id: '3',
    name: 'Suresh Iyer',
    quote: 'Our family dentist for decades. The trust we have in Dr. Pai is unmatched in Thane.',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'What treatments do you offer?',
    answer: 'We offer a full range of services including preventive care, extractions, implants, cosmetic dentistry, laser treatments, and root canals.'
  },
  {
    id: 'f2',
    question: 'How can I book an appointment?',
    answer: 'You can book an appointment by calling us directly at +91 98765 43210, via WhatsApp, or by filling out the contact form on our website.'
  },
  {
    id: 'f3',
    question: 'Do you accept walk-ins or emergencies?',
    answer: 'While we prefer appointments, we always prioritize dental emergencies and try to accommodate walk-ins when possible.'
  },
  {
    id: 'f4',
    question: 'What are payment options and consultation fees?',
    answer: 'We accept cash, UPI, and major credit/debit cards. Our basic consultation fee starts at ₹500, but may vary based on the complexity of the visit.'
  }
];

export const GALLERY: GalleryImage[] = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop', title: 'Modern Consultation Room', category: 'interior' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop', title: 'Advanced Sterilization Unit', category: 'equipment' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1445527815219-ecbfec67492e?q=80&w=800&auto=format&fit=crop', title: 'Gentle Procedure Setup', category: 'procedure' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop', title: 'Patient Waiting Lounge', category: 'interior' },
  { id: 'g5', url: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800&auto=format&fit=crop', title: 'Before & After: Smile Design', category: 'transformation' },
  { id: 'g6', url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop', title: 'Digital X-Ray System', category: 'equipment' }
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  'ShieldCheck': <ShieldCheck className="w-8 h-8" />,
  'Trash2': <Trash2 className="w-8 h-8" />,
  'Stethoscope': <Stethoscope className="w-8 h-8" />,
  'Sparkles': <Sparkles className="w-8 h-8" />,
  'Zap': <Zap className="w-8 h-8" />,
  'Activity': <Activity className="w-8 h-8" />,
  'Smile': <Smile className="w-8 h-8" />,
  'UserRound': <UserRound className="w-8 h-8" />,
  'HeartHandshake': <HeartHandshake className="w-8 h-8" />,
  'Clock': <Clock className="w-8 h-8" />,
  'MapPin': <MapPin className="w-8 h-8" />
};
