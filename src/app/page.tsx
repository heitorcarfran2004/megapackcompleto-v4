'use client';

import { useFirebase, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { LoadingSpinner } from '@/components/loading-spinner';
import Logo from '@/components/logo';
import { ChevronRight, LogOut } from 'lucide-react';
import { signOut } from 'firebase/auth';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { filminhos, historias } from '@/lib/content-data';

export default function DashboardPage() {
  const { auth } = useFirebase();
  const { user, isUserLoading: loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleSignOut = () => {
    signOut(auth);
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <LoadingSpinner className="h-12 w-12" />
      </div>
    );
  }
  
  const allFilminhos = [...filminhos, ...filminhos];
  const allHistorias = [...historias, ...historias];

  return (
    <div className="min-h-screen w-full">
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border/80 bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <Logo />
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground hidden sm:inline-block">
            {user.email}
          </span>
          <Button variant="ghost" size="sm" onClick={handleSignOut}>
            Sair
            <LogOut className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Painel Principal
          </h1>
          <p className="text-muted-foreground mt-[5px] text-lg">
            Bem-vindo(a) de volta!
          </p>
        </div>

        <section className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-headline text-2xl font-bold">Filminhos</h2>
            <div className="flex items-center text-sm text-muted-foreground">
              <span className="hidden sm:inline">deslize para o lado</span>
              <ChevronRight className="h-9 w-9 text-white animate-scale-pulse ml-2" />
            </div>
          </div>
          <Carousel
            opts={{
              align: 'start',
            }}
            className="w-full"
          >
            <CarouselContent>
              {allFilminhos.map((filminho, index) => (
                <CarouselItem
                  key={`${filminho.slug}-${index}`}
                  className="basis-2/5 sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
                >
                  <Link href={`/filminhos/${filminho.slug}`} passHref>
                    <div className="p-0.5">
                      <Card className="overflow-hidden shadow-lg hover:shadow-primary/50 transition-shadow">
                        <CardContent className="p-0">
                          <Image
                            src={filminho.cover}
                            alt={`Capa de ${filminho.title}`}
                            width={300}
                            height={450}
                            className="aspect-[2/3] w-full object-cover"
                          />
                        </CardContent>
                      </Card>
                      <p className="mt-2 text-center font-medium text-sm text-foreground truncate">
                        {filminho.title}
                      </p>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-headline text-2xl font-bold">Histórias</h2>
            <div className="flex items-center text-sm text-muted-foreground">
              <span className="hidden sm:inline">deslize para o lado</span>
              <ChevronRight className="h-9 w-9 text-white animate-scale-pulse ml-2" />
            </div>
          </div>
          <Carousel
            opts={{
              align: 'start',
            }}
            className="w-full"
          >
            <CarouselContent>
              {allHistorias.map((historia, index) => (
                <CarouselItem
                  key={`${historia.slug}-${index}`}
                  className="basis-2/5 sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
                >
                  <Link href={`/historias/${historia.slug}`} passHref>
                    <div className="p-0.5">
                      <Card className="overflow-hidden shadow-lg hover:shadow-primary/50 transition-shadow">
                        <CardContent className="p-0">
                          <Image
                            src={historia.cover}
                            alt={`Capa de ${historia.title}`}
                            width={300}
                            height={450}
                            className="aspect-[2/3] w-full object-cover"
                          />
                        </CardContent>
                      </Card>
                      <p className="mt-2 text-center font-medium text-sm text-foreground truncate">
                        {historia.title}
                      </p>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </section>
      </main>
    </div>
  );
}
