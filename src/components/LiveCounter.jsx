import { Building2, MapPin } from 'lucide-react';

export default function LiveCounter() {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
      <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground"><MapPin className="h-3.5 w-3.5 text-primary" /> Manaus, Amazonas</span>
      <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground"><Building2 className="h-3.5 w-3.5 text-primary" /> Soluções empresariais</span>
    </div>
  );
}
