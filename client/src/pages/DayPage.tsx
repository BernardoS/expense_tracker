import { AlertCircle, Calendar, Plus, Sparkles } from 'lucide-react';
import { useLocation } from 'wouter';
import { useExpense } from '@/contexts/ExpenseContext';
import MascotSticker from '@/components/metabuddy/MascotSticker';
import { getMascotState, mascotStates } from '@/components/metabuddy/mascotAssets';

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function DayPage() {
  const { getDailySpent, getAdjustedDailyLimit, activeBudget } = useExpense();
  const [, setLocation] = useLocation();
  const today = new Date().toISOString().split('T')[0];
  const dailySpent = getDailySpent(today);
  const dailyLimit = getAdjustedDailyLimit(today);
  const dailyRemaining = Math.max(0, dailyLimit - dailySpent);
  const percentage = dailyLimit > 0 ? Math.min(100, (dailySpent / dailyLimit) * 100) : 0;
  const mascotState = getMascotState(dailySpent, dailyLimit);
  const mascot = mascotStates[mascotState];
  const dateLabel = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' });

  if (!activeBudget) return <div className="mx-auto flex min-h-[70vh] max-w-6xl items-center justify-center px-5 py-12"><section className="max-w-md rounded-2xl border-2 border-border bg-[#FDE047] p-8 text-center shadow-[4px_4px_0_#1A1A1A]"><Calendar className="mx-auto mb-5 h-14 w-14" /><h1 className="font-headline mb-3 text-3xl">Seu Dia</h1><p className="mb-7 text-lg text-foreground/70">Defina uma meta de gastos para começar.</p><button onClick={() => setLocation('/gastos')} className="rounded-2xl border-2 border-border bg-[#4F46E5] px-6 py-3 font-bold text-white shadow-[3px_3px_0_#1A1A1A]">Definir meta</button></section></div>;

  return <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8">
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="font-label uppercase text-muted-foreground">{dateLabel}</p><h1 className="font-headline mt-1 text-3xl">Seu Dia</h1></div><button onClick={() => setLocation('/gastos')} className="flex items-center justify-center gap-2 rounded-2xl border-2 border-border bg-[#4F46E5] px-5 py-3 font-bold text-white shadow-[3px_3px_0_#1A1A1A]"><Plus className="h-5 w-5" /> Adicionar gasto</button></div>
    <div className="grid gap-6 lg:grid-cols-12">
      <section aria-label={`${mascot.label}: ${mascot.message}`} className={`flex w-full items-center gap-4 rounded-2xl border-2 border-border p-4 shadow-[3px_3px_0_#1A1A1A] lg:col-span-4 ${mascotState === 'positive' ? 'bg-[#D1FAE5]' : mascotState === 'attention' ? 'bg-[#FEF3C7]' : 'bg-[#FEE2E2]'}`}><MascotSticker state={mascotState} /><p className="font-title text-foreground">{mascot.message}</p></section>
      <section className="rounded-2xl border-2 border-border bg-card p-6 shadow-[4px_4px_0_#1A1A1A] sm:p-8 lg:col-span-8"><div className="flex items-start justify-between gap-4"><div><p className="font-label uppercase text-muted-foreground">Disponível hoje</p><p className="font-display mt-1 text-4xl">{money(dailyRemaining)}</p></div><div className="rounded-2xl border-2 border-border bg-[#FEF9C3] px-4 py-2 text-center"><p className="font-headline text-xl">{Math.round(percentage)}%</p><p className="font-label">do limite usado</p></div></div><div className="mt-7 h-5 overflow-hidden rounded-full border-2 border-border bg-[#F8F7F4]" role="progressbar" aria-label="Limite diário usado" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(percentage)}><div className="h-full bg-[#4F46E5] transition-all duration-300" style={{ width: `${percentage}%` }} /></div><div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border-2 border-border bg-[#EEF0FF] p-4"><p className="font-label uppercase">Limite diário</p><p className="font-headline mt-1 text-2xl">{money(dailyLimit)}</p></div><div className="rounded-2xl border-2 border-border bg-[#F3F1EC] p-4"><p className="font-label uppercase">Gasto hoje</p><p className="font-headline mt-1 text-2xl">{money(dailySpent)}</p></div></div></section>
    </div>
    <section className={`mt-6 flex items-center gap-3 rounded-2xl border-2 border-border p-5 shadow-[3px_3px_0_#1A1A1A] ${dailyRemaining > 0 ? 'bg-[#EEF0FF]' : 'bg-red-50'}`}>{dailyRemaining > 0 ? <Sparkles className="h-5 w-5 text-[#4F46E5]" /> : <AlertCircle className="h-5 w-5 text-destructive" />}<p className="font-title">{dailyRemaining > 0 ? `Você pode gastar até ${money(dailyRemaining)} hoje.` : 'Limite diário atingido.'}</p></section><p className="mt-4 text-sm text-muted-foreground">Meta ativa: <strong className="text-foreground">{activeBudget.name}</strong></p>
  </div>;
}
