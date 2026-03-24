import { yupResolver } from '@hookform/resolvers/yup';
import { createFileRoute, useRouter } from '@tanstack/react-router';
import { AtSign, Check, Lock, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { object, string, type InferType } from 'yup';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { LogoEco } from '@/components/ui/LogoEco';
import { COOKIE_NAMES } from '@/constants';
import { useSignIn } from '@/features/auth-feature/hooks/use-sign-in';
import Cookies from 'js-cookie';

const schema = object({
  email: string().email('Email inválido').required('O email é obrigatório'),
  password: string()
    .min(6, 'A senha deve ter no mínimo 6 caracteres')
    .required('A senha é obrigatória'),
});

type FormData = InferType<typeof schema>;

export const Route = createFileRoute('/sign-in/')({
  component: LoginPage,
});

function LoginPage() {
  const form = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const { navigate } = useRouter();

  const { mutate, isPending } = useSignIn();

  function onSubmit(data: FormData) {
    mutate(data, {
      onSuccess: (session) => {
        Cookies.set(COOKIE_NAMES.SESSION_TOKEN, JSON.stringify(session), {
          expires: 7,
        });
        toast.success('Login realizado com sucesso!', {
          icon: <Check />,
        });
        navigate({ to: '/' });
      },
      onError: () => {
        toast.error(
          'Falha no login. Verifique suas credenciais e tente novamente.',
          {
            icon: <X />,
          },
        );
      },
    });
  }

  return (
    <div className="flex h-screen items-center justify-center bg-lime-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-col items-center justify-center">
          <LogoEco width={240} height={240} withText />
          <CardDescription>Acesse sua conta para continuar</CardDescription>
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
                      <div className="relative">
                        <AtSign className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                        <Input
                          placeholder="seu@email.com"
                          {...field}
                          className="pl-10"
                        />
                      </div>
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
                      <div className="relative">
                        <Lock className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                        <Input
                          type="password"
                          placeholder="Sua senha"
                          {...field}
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center justify-between">
                <Button variant="link" className="px-0" type="button">
                  Esqueceu a senha?
                </Button>
              </div>

              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
