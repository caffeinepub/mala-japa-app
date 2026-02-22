import { useNavigate } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useCreateProfile } from '../hooks/useQueries';
import ProfileForm from '../components/ProfileForm';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function CreateProfile() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const createProfile = useCreateProfile();

  const handleSubmit = async (data: Parameters<typeof createProfile.mutate>[0]) => {
    try {
      await createProfile.mutateAsync(data);
      toast.success(t('createProfile.success'));
      navigate({ to: '/' });
    } catch (error) {
      toast.error(t('common.error'));
      console.error('Error creating profile:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Button
        onClick={() => navigate({ to: '/' })}
        variant="ghost"
        className="text-sacred-brown hover:bg-gold/20"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        {t('common.back')}
      </Button>

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border-4 border-gold">
        <h2 className="text-3xl font-bold text-sacred-brown mb-6 text-center font-serif">
          {t('createProfile.title')}
        </h2>
        <ProfileForm onSubmit={handleSubmit} isSubmitting={createProfile.isPending} />
      </div>
    </div>
  );
}
