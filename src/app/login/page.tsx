'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useFirebase, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import AuthLayout from '@/components/auth-layout';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast";
import { LoadingSpinner } from '@/components/loading-spinner';
import { signInWithEmailAndPassword } from 'firebase/auth';

const formSchema = z.object({
  email: z.string().email({ message: 'Por favor, insira um email válido.' }),
  password: z.string().min(1, { message: 'A senha é obrigatória.' }),
});

export default function LoginPage() {
  const { auth } = useFirebase();
  const { user, isUserLoading: authLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [formLoading, setFormLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setFormLoading(true);
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      router.push('/');
    } catch (error: any) {
      let message = "Ocorreu um erro, tente novamente.";
      if (error.code === 'auth/invalid-credential') {
        message = 'Email ou senha inválidos. Por favor, tente novamente.'
      }
      toast({
        variant: "destructive",
        title: "Erro ao fazer login",
        description: message,
      });
    } finally {
      setFormLoading(false);
    }
  }

  if (authLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner className="h-12 w-12" />
      </div>
    );
  }

  return (
    <AuthLayout>
      <Card className="bg-card/80 backdrop-blur-sm shadow-2xl shadow-black/50">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Acessar Conta</CardTitle>
          <CardDescription>Bem-vindo(a) de volta! Insira seus dados.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="seu@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="********" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={formLoading}>
                {formLoading ? <LoadingSpinner /> : 'Entrar'}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-4">
          <Link href="/recuperar-senha" passHref>
            <Button variant="link" className="p-0 h-auto font-normal text-sm text-muted-foreground">Esqueceu sua senha?</Button>
          </Link>
          <div className='text-sm text-muted-foreground'>
            Não tem uma conta?{' '}
            <Link href="/registro" passHref>
              <span className="font-semibold text-primary hover:underline cursor-pointer">Crie uma agora.</span>
            </Link>
          </div>
        </CardFooter>
      </Card>
    </AuthLayout>
  );
}
