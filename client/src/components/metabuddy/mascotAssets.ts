export type MascotState = 'positive' | 'attention' | 'danger';

export const mascotStates: Record<MascotState, { src: string; message: string; label: string }> = {
  positive: { src: '/assets/metabuddy/default.png', message: 'Boa! Tá tudo sob controle', label: 'MetaBuddy' },
  attention: { src: '/assets/metabuddy/warning.png', message: 'Opa! Cuidado, tá chegando no limite', label: 'MetaBuddy, atenção' },
  danger: { src: '/assets/metabuddy/danger.png', message: 'Ih! É bom pensar antes de fazer um próximo gasto hein', label: 'MetaBuddy, alerta' },
};

export function getMascotState(dailySpent: number, dailyLimit: number): MascotState {
  if (dailyLimit <= 0) return dailySpent > 0 ? 'danger' : 'positive';
  const usage = dailySpent / dailyLimit;
  if (usage <= 0.5) return 'positive';
  if (usage <= 1) return 'attention';
  return 'danger';
}
