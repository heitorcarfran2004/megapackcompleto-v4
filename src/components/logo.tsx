import { Film } from 'lucide-react';

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 text-white ${className}`}>
      <Film className="h-8 w-8 text-primary" />
      <span className="font-headline text-2xl font-bold tracking-tight">
        MegaPacks
      </span>
    </div>
  );
};

export default Logo;
