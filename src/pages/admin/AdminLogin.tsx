import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlert, Eye, EyeOff, Loader2, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Logo } from '../../components/brand/Logo';
import { Field } from '../../components/ui/Field';
import { useAuth } from '../../hooks/useAuth';

const schema = z.object({
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});
type Values = z.infer<typeof schema>;

export default function AdminLogin() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/admin';
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  useEffect(() => {
    document.title = 'Admin login · Freelan Sri Lanka';
  }, []);

  if (user) return <Navigate to={from} replace />;

  const onSubmit = handleSubmit(async (v) => {
    setError(null);
    try {
      await login(v.email, v.password);
      navigate(from, { replace: true });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Sign in failed');
    }
  });

  return (
    <div className="grain relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#a8021d_0%,#d90429_52%,#b80322_100%)] px-4 py-10 sm:px-6">
      <div aria-hidden="true" className="absolute -top-32 -right-24 size-[420px] rounded-full bg-turmeric/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 -left-32 size-[500px] rounded-full bg-maroon/35 blur-3xl" />

      <main className="relative w-full max-w-[440px] rounded-[2rem] bg-white px-6 py-9 shadow-[0_30px_90px_-25px_rgba(42,2,8,0.65)] sm:px-10 sm:py-11">
        <div className="text-center">
          <Link to="/" aria-label="Freelan home" className="inline-block rounded-xl">
            <Logo className="w-44 sm:w-48" />
          </Link>
          <div className="mt-7 flex items-center justify-center gap-2 text-chilli">
            <ShieldCheck className="size-5" aria-hidden="true" />
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase">Staff portal</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-chilli sm:text-4xl">Welcome back</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink/55">Sign in to manage orders and keep your Freelan store moving.</p>
        </div>

          {error && (
            <div role="alert" className="mt-6 flex items-start gap-3 rounded-2xl bg-chilli/10 p-4 text-sm font-medium text-chilli-700">
              <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} noValidate className="mt-7 space-y-4">
            <Field label="Email" icon={Mail} error={errors.email?.message} required>
              {(id, d) => <input id={id} aria-describedby={d} type="email" autoComplete="username" placeholder="you@freelan.lk" {...register('email')} />}
            </Field>
            <Field
              label="Password"
              icon={Lock}
              error={errors.password?.message}
              required
              trailing={
                <button type="button" onClick={() => setShow((s) => !s)} className="focus-dark rounded-full p-1.5 text-ink/50 hover:text-ink" aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show}>
                  {show ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
                </button>
              }
            >
              {(id, d) => <input id={id} aria-describedby={d} type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="••••••••" {...register('password')} />}
            </Field>
            <button
              type="submit"
              disabled={isSubmitting}
              className="focus-dark flex w-full items-center justify-center gap-2 rounded-full bg-chilli px-6 py-4 font-bold text-cream shadow-lg shadow-chilli/25 transition hover:bg-chilli-600 disabled:opacity-70"
            >
              {isSubmitting && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <p className="mt-8 text-center text-sm">
            <Link to="/" className="font-semibold text-chilli/75 hover:text-chilli">
              ← Back to website
            </Link>
          </p>
      </main>
    </div>
  );
}
