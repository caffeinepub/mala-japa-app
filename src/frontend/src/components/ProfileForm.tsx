import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Language, ExternalBlob } from '../backend';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface ProfileFormProps {
  onSubmit: (data: { name: string; photo: ExternalBlob; language: Language }) => void;
  isSubmitting: boolean;
}

export default function ProfileForm({ onSubmit, isSubmitting }: ProfileFormProps) {
  const { t, language } = useLanguage();
  const [name, setName] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(
    language === 'hi' ? Language.hindi : language === 'gu' ? Language.gujarati : Language.english
  );
  const [photo, setPhoto] = useState<ExternalBlob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('/assets/generated/deity-placeholder.dim_400x400.png');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const arrayBuffer = event.target?.result as ArrayBuffer;
      const uint8Array = new Uint8Array(arrayBuffer);
      
      const blob = ExternalBlob.fromBytes(uint8Array).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });
      
      setPhoto(blob);
      setPreviewUrl(URL.createObjectURL(file));
      setIsUploading(false);
    };
    reader.readAsArrayBuffer(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !photo) return;
    onSubmit({ name: name.trim(), photo, language: selectedLanguage });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-sacred-brown font-semibold">
          {t('createProfile.nameLabel')}
        </Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('createProfile.namePlaceholder')}
          required
          className="border-gold/50 focus:border-gold bg-white/90"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="language" className="text-sacred-brown font-semibold">
          {t('createProfile.languageLabel')}
        </Label>
        <Select
          value={selectedLanguage}
          onValueChange={(value) => setSelectedLanguage(value as Language)}
        >
          <SelectTrigger className="border-gold/50 focus:border-gold bg-white/90">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={Language.english}>{t('languages.english')}</SelectItem>
            <SelectItem value={Language.hindi}>{t('languages.hindi')}</SelectItem>
            <SelectItem value={Language.gujarati}>{t('languages.gujarati')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-sacred-brown font-semibold">
          {t('createProfile.photoLabel')}
        </Label>
        <div className="flex flex-col items-center gap-4">
          <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-gold shadow-lg">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full">
            <input
              type="file"
              id="photo"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              disabled={isUploading}
            />
            <Label htmlFor="photo">
              <Button
                type="button"
                variant="outline"
                className="w-full border-gold text-sacred-brown hover:bg-gold/20"
                disabled={isUploading}
                asChild
              >
                <span>
                  <Upload className="w-4 h-4 mr-2" />
                  {isUploading ? t('createProfile.uploading') : t('createProfile.uploadPhoto')}
                </span>
              </Button>
            </Label>
            {isUploading && uploadProgress > 0 && (
              <Progress value={uploadProgress} className="mt-2" />
            )}
          </div>
        </div>
      </div>

      <Button
        type="submit"
        disabled={!name.trim() || !photo || isSubmitting || isUploading}
        className="w-full bg-saffron hover:bg-saffron-dark text-white font-bold py-6 text-lg shadow-lg"
      >
        {isSubmitting ? t('createProfile.creating') : t('createProfile.create')}
      </Button>
    </form>
  );
}
