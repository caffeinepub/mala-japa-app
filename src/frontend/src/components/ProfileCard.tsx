import { Link } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import type { DeityProfile } from '../backend';
import { useState } from 'react';

interface ProfileCardProps {
  name: string;
  profile: DeityProfile | null;
}

export default function ProfileCard({ name, profile }: ProfileCardProps) {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  const imageUrl = profile && !imageError 
    ? profile.photo.getDirectURL() 
    : '/assets/generated/deity-placeholder.dim_400x400.png';

  return (
    <Link
      to="/counter/$deityName"
      params={{ deityName: name }}
      className="block group"
    >
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-gold/30 hover:border-gold hover:scale-105">
        <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-gold-light to-cream">
          <img
            src={imageUrl}
            alt={name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sacred-brown/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="p-4 bg-gradient-to-br from-saffron-light to-gold-light">
          <h3 className="text-xl font-bold text-sacred-brown text-center font-serif truncate">
            {name}
          </h3>
        </div>
      </div>
    </Link>
  );
}
