import { Mail, MapPin, Phone } from 'lucide-react';
import { Branch, CMSContent } from '@/types';

interface AcademyContactInfoSectionProps {
  cms: CMSContent | null;
  branches: Branch[];
}

export function AcademyContactInfoSection({
  cms,
  branches,
}: AcademyContactInfoSectionProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">
        Academy Information
      </h2>

      <div className="flex flex-col gap-4 mb-8">
        <div className="glass-card rounded-xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0">
            <Phone className="text-gold" size={24} />
          </div>

          <div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">
              Phone
            </div>

            <div className="text-white font-medium">
              {cms?.contactPhone}
            </div>
          </div>
        </div>

        <div className="glass-card rounded-xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0">
            <Mail className="text-gold" size={24} />
          </div>

          <div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">
              Email
            </div>

            <div className="text-white font-medium">
              {cms?.contactEmail}
            </div>
          </div>
        </div>

        <div className="glass-card rounded-xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0">
            <MapPin className="text-gold" size={24} />
          </div>

          <div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">
              Address
            </div>

            <div className="text-white font-medium">
              {cms?.contactAddress}
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-gold-light mb-4">
        Our Branches
      </h3>

      <div className="flex flex-col gap-3">
        {branches.map((branch) => (
          <div
            key={branch.id}
            className="glass-card rounded-xl p-4"
          >
            <div className="text-sm font-semibold text-white mb-1">
              {branch.name}
            </div>

            <p className="text-xs text-gray-400">
              {branch.address}
            </p>

            <p className="text-xs text-gold mt-1">
              {branch.contact}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}