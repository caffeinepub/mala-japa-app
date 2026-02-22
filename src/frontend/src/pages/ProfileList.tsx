import { useNavigate } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useGetProfiles, useGetProfileDetails } from '../hooks/useQueries';
import ProfileCard from '../components/ProfileCard';
import { Button } from '@/components/ui/button';
import { Plus, Loader2 } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function ProfileList() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { data: profileNames, isLoading } = useGetProfiles();
  const { identity, login, isLoginIdle } = useInternetIdentity();

  if (!identity && isLoginIdle) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 text-center border-4 border-gold">
          <img 
            src="/assets/generated/app-icon.dim_512x512.png" 
            alt="Divine Counter" 
            className="w-32 h-32 mx-auto mb-6 rounded-full shadow-lg"
          />
          <h2 className="text-3xl font-bold text-sacred-brown mb-4 font-serif">
            {t('app.title')}
          </h2>
          <p className="text-sacred-brown/70 mb-8">
            {t('app.subtitle')}
          </p>
          <Button
            onClick={login}
            className="bg-saffron hover:bg-saffron-dark text-white font-bold py-6 px-12 text-lg shadow-lg"
          >
            Login to Continue
          </Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-12 h-12 animate-spin text-saffron" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-sacred-brown font-serif">
          {t('profiles.title')}
        </h2>
        <Button
          onClick={() => navigate({ to: '/create-profile' })}
          className="bg-saffron hover:bg-saffron-dark text-white font-bold shadow-lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          {t('profiles.createNew')}
        </Button>
      </div>

      {!profileNames || profileNames.length === 0 ? (
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-12 text-center border-2 border-gold/30">
          <p className="text-xl text-sacred-brown/70 mb-2">{t('profiles.empty')}</p>
          <p className="text-sacred-brown/50 mb-6">{t('profiles.emptyDesc')}</p>
          <Button
            onClick={() => navigate({ to: '/create-profile' })}
            className="bg-saffron hover:bg-saffron-dark text-white font-bold shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            {t('profiles.createNew')}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {profileNames.map((name) => (
            <ProfileCardWrapper key={name} name={name} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProfileCardWrapper({ name }: { name: string }) {
  const { data: profile } = useGetProfileDetails(name);
  return <ProfileCard name={name} profile={profile || null} />;
}
