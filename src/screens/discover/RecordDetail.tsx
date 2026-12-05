import { useEffect, useState } from 'react';
import { useTheme } from '../../theme';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import Back from '../../../assets/figma/icon-back.svg';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { api } from '../../api/client';


export function RecordDetail({ path }: { path: string | null }) {
const theme = useTheme();
    const [title, setTitle] = useState('');
  const [lines, setLines] = useState<string[]>([]);
  const [missing, setMissing] = useState(!path);

  useEffect(() => {
    if (!path) return;
    let cancelled = false;
    api<Record<string, unknown>>(path)
      .then((body) => {
        if (cancelled) return;
        const record = (body.person ?? body.team ?? body.match ?? body.competition ?? body) as Record<string, unknown>;
        const name = String(record.name ?? record.title ?? 'Details');
        const next = Object.entries(record)
          .filter(([key, value]) => key !== 'name' && key !== 'title' && (typeof value === 'string' || typeof value === 'number'))
          .slice(0, 8)
          .map(([key, value]) => `${key}: ${value}`);
        setTitle(name);
        setLines(next);
      })
      .catch(() => {
        if (!cancelled) setMissing(true);
      });
    return () => {
      cancelled = true;
    };
  }, [path]);

  if (!path || missing) {
    return (
      <PhoneScreen>
        <View style={{ flex: 1, paddingTop: 72, paddingHorizontal: 20, gap: 16 }}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Back">
            <Back width={20} height={20} />
          </Pressable>
          <AppText size={24} weight="semibold" color={theme.text}>
            Nothing here yet
          </AppText>
        </View>
      </PhoneScreen>
    );
  }

  return (
    <PhoneScreen>
      <View style={{ flex: 1, paddingTop: 72, paddingHorizontal: 20, gap: 12 }}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Back">
          <Back width={20} height={20} />
        </Pressable>
        <AppText size={28} weight="semibold" color={theme.text}>
          {title || 'Loading'}
        </AppText>
        {lines.map((line) => (
          <AppText key={line} size={15} color={theme.textSecondary}>
            {line}
          </AppText>
        ))}
      </View>
    </PhoneScreen>
  );
}
