'use client';

import { useParams, useRouter } from 'next/navigation';
import { historias } from '@/lib/content-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Maximize, Minimize } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { useEffect, useState, useRef, useCallback } from 'react';
import { LoadingSpinner } from '@/components/loading-spinner';

export default function HQReaderPage() {
  const params = useParams();
  const router = useRouter();
  const { slug, hqId } = params;

  const historia = historias.find((h) => h.slug === slug);
  const hq = historia?.hqs.find((h) => h.id === hqId);

  const { user, isUserLoading } = useUser();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const readerRef = useRef<HTMLDivElement>(null);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      readerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);


  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner className="h-12 w-12" />
      </div>
    );
  }

  if (!hq) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center">
        <p className="text-2xl font-bold">HQ não encontrada</p>
        <Link href={slug ? `/historias/${slug}` : '/'} passHref>
          <Button variant="link" className="mt-4">
            Voltar para a lista de HQs
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div ref={readerRef} className="bg-background min-h-screen">
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border/80 bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>
        <div className="text-center">
            <h1 className="font-headline text-xl font-bold tracking-tight truncate">{historia?.title}</h1>
            <p className="text-sm text-muted-foreground">{hq.title}</p>
        </div>
        <Button variant="ghost" size="icon" onClick={toggleFullscreen}>
          {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
        </Button>
      </header>

      <main className="flex flex-col items-center py-8">
        <div className="w-full max-w-4xl space-y-2">
          {hq.pages.map((pageUrl, index) => (
            <div key={index} className="relative w-full">
               <Image
                src={pageUrl}
                alt={`Página ${index + 1} de ${hq.title}`}
                width={900}
                height={1350} 
                className="w-full h-auto object-contain"
                priority={index < 2} // Prioritize loading first 2 images
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
