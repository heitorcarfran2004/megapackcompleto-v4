'use client';

import { useParams, useRouter } from 'next/navigation';
import { historias } from '@/lib/content-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { useEffect } from 'react';
import { LoadingSpinner } from '@/components/loading-spinner';
import { Card, CardContent } from '@/components/ui/card';

export default function HistoriaPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const historia = historias.find((h) => h.slug === slug);
  const { user, isUserLoading } = useUser();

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

  if (!historia) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center">
        <p className="text-2xl font-bold">História não encontrada</p>
        <Link href="/" passHref>
          <Button variant="link" className="mt-4">
            Voltar para a Home
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="relative h-64 md:h-96 w-full">
        <Image
          src={historia.cover}
          alt={`Capa de ${historia.title}`}
          layout="fill"
          objectFit="cover"
          className="opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute top-4 left-4">
          <Button variant="ghost" onClick={() => router.push('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
        </div>
        <div className="absolute bottom-0 left-0 p-8">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-white">
            {historia.title}
          </h1>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {historia.hqs.map((hq) => (
            <Link key={hq.id} href={`/historias/${slug}/${hq.id}`} passHref>
              <Card className="overflow-hidden shadow-lg hover:shadow-primary/50 transition-shadow group">
                <CardContent className="p-0 relative">
                  <Image
                    src={hq.pages[0]}
                    alt={`Capa de ${hq.title}`}
                    width={300}
                    height={450}
                    className="aspect-[2/3] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                     <BookOpen className="h-12 w-12 text-white/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </CardContent>
              </Card>
              <p className="mt-2 text-center font-medium text-sm text-foreground truncate">
                {hq.title} ({hq.pages.length} pgs)
              </p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
