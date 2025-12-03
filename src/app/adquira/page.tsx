'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { LoadingSpinner } from '@/components/loading-spinner';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const premiumProducts: { name: string; cover: string; link: string }[] = [
  { name: 'Corno manso', cover: 'https://i.imgur.com/Y899khC.png', link: 'https://www.ggcheckout.com/checkout/v2/LW3dONtctUXHObAKwAho' },
  { name: 'Coroas em Ação', cover: 'https://i.imgur.com/P88sswM.png', link: 'https://www.ggcheckout.com/checkout/v2/X6TePtXOnBQdhb2Ilazh' },
  { name: 'Flagras Reais Empregadas Domésticas', cover: 'https://i.imgur.com/xxkKl6K.png', link: 'https://www.ggcheckout.com/checkout/v2/iqn7Q4xf15RHVi4TORfm' },
  { name: 'Loucas por Anal', cover: 'https://i.imgur.com/HZz00DI.png', link: 'https://www.ggcheckout.com/checkout/v2/n54KN8w1FbL0JLSkJi35' },
  { name: 'Negão x Loirinhas', cover: 'https://i.imgur.com/Cpxm4jn.png', link: 'https://www.ggcheckout.com/checkout/v2/zGazZS0yoi3N9nStm28A' },
  { name: 'Teste do Sofá', cover: 'https://i.imgur.com/ALaBMW2.png', link: 'https://www.ggcheckout.com/checkout/v2/SXiBTOdC3aLdNNSY0MuP' },
  { name: 'Sexo em Família', cover: 'https://i.imgur.com/HXEqTjH.png', link: 'https://www.ggcheckout.com/checkout/v2/BhGAqFFSDdCZIqYjqPdx' },
  { name: 'Minha Professora', cover: 'https://i.imgur.com/qSukD0O.png', link: 'https://www.ggcheckout.com/checkout/v2/nJtiOXBmKGxyDRQH6EXh' },
  { name: 'Traições no bairro', cover: 'https://i.imgur.com/8L8Hxmg.png', link: 'https://www.ggcheckout.com/checkout/v2/whTz5kWzv58B4ADmgvYo' },
  { name: 'Travestis x Ninfetas', cover: 'https://i.imgur.com/5vlFZH1.png', link: 'https://www.ggcheckout.com/checkout/v2/SHs9utnfOTikwot4kaZq' },
  { name: 'Empregadas Domésticas Gostosas', cover: 'https://i.imgur.com/Ob6ti2B.png', link: 'https://www.ggcheckout.com/checkout/v2/AfUEpwjQsC5AtXmvxlFy' },
  { name: 'Pedindo Carona', cover: 'https://i.imgur.com/R2ITaGE.png', link: 'https://www.ggcheckout.com/checkout/v2/oyTofOBfUBR8DFOHghyQ' },
  { name: 'Big Bundas Brasil', cover: 'https://i.imgur.com/LbLUXpd.png', link: 'https://www.ggcheckout.com/checkout/v2/IEC8PqkYn4FnOa7mwjpS' },
  { name: 'Putas de Estrada', cover: 'https://i.imgur.com/GlSYXAZ.png', link: 'https://www.ggcheckout.com/checkout/v2/dm5wlvSvgaT9OoeTrpF3' },
  { name: 'Putinhas da Fazenda', cover: 'https://i.imgur.com/PKCgLKf.png', link: 'https://www.ggcheckout.com/checkout/v2/1PzRiTpN7LLNfUv0by1m' },
  { name: 'Um tesão de babá', cover: 'https://i.imgur.com/XnF7ytL.png', link: 'https://www.ggcheckout.com/checkout/v2/5e4jE73D2sCdn8ZhIkwJ' },
  { name: 'Lava Rápido das tetudas', cover: 'https://i.imgur.com/r1ruweP.png', link: 'https://www.ggcheckout.com/checkout/v2/YL9oIwbJ1YwgZ9EDbpa3' },
  { name: 'Ônibus Escolar', cover: 'https://i.imgur.com/191tIQH.png', link: 'https://www.ggcheckout.com/checkout/v2/cJpy3UapbVJvmehpw9AR' },
  { name: 'Bundudas da Academia', cover: 'https://i.imgur.com/pvXUEhh.png', link: 'https://www.ggcheckout.com/checkout/v2/W67uLTJnHysSgnDyxCUn' },
  { name: 'Faveladas', cover: 'https://i.imgur.com/nlI4Mqh.png', link: 'https://www.ggcheckout.com/checkout/v2/eiIBQyGjlsq2mOQRXiI1' },
  { name: 'Uma Sogra de Fuder', cover: 'https://i.imgur.com/gumQUj6.png', link: 'https://www.ggcheckout.com/checkout/v2/MlXG0ErIKEaPicREvg6R' },
  { name: 'Flagras Reais de Vizinhas', cover: 'https://i.imgur.com/RdEPtEj.png', link: '#' },
  { name: 'Aniversário de 18 anos', cover: 'https://i.imgur.com/1UCSgt4.png', link: 'https://www.ggcheckout.com/checkout/v2/kkq7gHHlGbS8JYNPjpSP' },
  { name: 'Balada Proibida', cover: 'https://i.imgur.com/FDCa5Mp.png', link: 'https://www.ggcheckout.com/checkout/v2/T9cd3GjLAdWUcJq1kFbu' },
  { name: 'Plantão Médico 2', cover: 'https://i.imgur.com/KeyFSr5.png', link: 'https://www.ggcheckout.com/checkout/v2/E0X2u3DofgPhDVxdfG6p' },
  { name: 'Hairy Potter', cover: 'https://i.imgur.com/hP9Vc4O.png', link: 'https://www.ggcheckout.com/checkout/v2/OWmQXkDPKO8ElIUd7wws' },
  { name: 'Scooby Doo', cover: 'https://i.imgur.com/xhcnMUJ.png', link: 'https://www.ggcheckout.com/checkout/v2/Aszoag5uo7E8cUG3j2R7' },
  { name: 'Trocas de Casais', cover: 'https://i.imgur.com/VfwoNLd.png', link: 'https://www.ggcheckout.com/checkout/v2/R9vaA79F6U8mc0UkgVG0' },
];


export default function AdquiraPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <LoadingSpinner className="h-12 w-12" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
       <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border/80 bg-background/80 px-4 backdrop-blur-sm sm:px-6 md:hidden">
        <Button variant="ghost" onClick={() => router.push('/')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>
        <h1 className="font-headline text-xl font-bold tracking-tight">Adquira Também</h1>
        <div className="w-10"></div>
      </header>

      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Adquira Também
          </h1>
          <p className="text-muted-foreground">
            Produtos extras que combinam com você
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {premiumProducts.map((product, index) => (
            <Link key={index} href={product.link} passHref target="_blank" rel="noopener noreferrer">
              <div className="p-0.5">
                <Card className="overflow-hidden shadow-lg hover:shadow-primary/50 transition-shadow">
                  <CardContent className="p-0">
                    <Image
                      src={product.cover}
                      alt={`Capa de ${product.name}`}
                      width={300}
                      height={450}
                      className="w-full object-contain"
                    />
                  </CardContent>
                </Card>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
