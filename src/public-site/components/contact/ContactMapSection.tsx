import { MapPin } from 'lucide-react';

export function ContactMapSection() {
  return (
    <div className="mt-12">
      <div className="glass-card rounded-2xl overflow-hidden h-80 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-black-secondary via-black-tertiary to-black-secondary flex items-center justify-center">
          <div className="text-center">
            <MapPin
              className="text-gold mx-auto mb-3"
              size={48}
            />

            <p className="text-gray-400">
              Interactive Map — Chennai, Tamil Nadu
            </p>

            <p className="text-xs text-gray-500 mt-2">
              Thiruvanmiyur · Kottivakkam · Triplicane
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}