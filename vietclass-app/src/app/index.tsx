import { Redirect } from 'expo-router';

import { useTienDo } from '@/tien-do';

export default function VaoApp() {
  const daChao = useTienDo((t) => t.daChao);
  return <Redirect href={daChao ? '/hoc' : '/chao'} />;
}
