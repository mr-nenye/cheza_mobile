import { Text, StyleSheet, View } from 'react-native';
import { Skeleton } from './motion';
import Dot from '../../assets/figma/weather-dot.svg';
import BlueDot from '../../assets/figma/weather-dot-blue.svg';
import { AppText } from './AppText';
import { colors } from '../tokens';

type Props = {
  Theme?: 'Dark' | 'Light';
  location?: string;
  temperature?: string;
  condition?: string;
  time?: string;
  date?: string;
  loading?: boolean;
};

export function MapWeatherHeader({
  Theme = 'Dark',
  location = 'New York, NY',
  temperature = '28°C',
  condition = 'Clear',
  time = '82°F',
  date = 'Wednesday, October 21, 2026',
  loading = false,
}: Props) {
  const light = Theme === 'Light';
  const strong = light ? colors['Neutral/gray-900'] : colors['Neutral/gray-0'];
  const muted = light ? colors['Neutral/slate-500'] : colors['Neutral/slate-400'];
  return (
    <View style={styles.header}>
      <View style={styles.location}>
        <View style={styles.dotSlot}>
          <View style={styles.dotGlow}>
            <Dot />
          </View>
        </View>
        <AppText
          size={12}
          weight="medium"
          leading={16}
          tracking={0.48}
          color={muted}
          numberOfLines={1}
          style={styles.locationLabel}
        >
          {location.toUpperCase()}
        </AppText>
      </View>
      <View style={styles.now}>
        {loading ? (
          <Skeleton width={148} height={52} radius={16} />
        ) : (
          <AppText size={64} weight="medium" leading={60} tracking={-2.56} color={strong}>
            {temperature}
          </AppText>
        )}
        <View style={styles.condition}>
          <AppText size={16} weight="semibold" leading={20} tracking={-0.16} color={strong}>
            {condition}
          </AppText>
          <Celsius time={time} color={muted} />
        </View>
      </View>
      <View style={styles.dateWrap}>
        <View style={[styles.pill, light ? styles.pillLight : styles.pillDark]}>
          <BlueDot />
          <AppText size={12} weight="medium" leading={16} color={strong}>
            {date}
          </AppText>
        </View>
      </View>
    </View>
  );
}

function Celsius({ time, color }: { time: string; color: string }) {
  const match = time.match(/^(\d+)\s*[°o]\s*(.*)$/);
  if (!match) {
    return (
      <AppText size={13} leading={18} color={color}>
        {time}
      </AppText>
    );
  }
  return (
    <AppText size={13} leading={18} color={color}>
      {match[1]}
      <Text style={{ fontFamily: 'Inter_400Regular', fontSize: 8.385, lineHeight: 18, color }}>°</Text>
      {match[2]}
    </AppText>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 6,
    alignItems: 'flex-start',
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    maxWidth: 250,
  },
  locationLabel: {
    flexShrink: 1,
  },
  dotSlot: {
    width: 6,
    height: 6,
  },
  dotGlow: {
    position: 'absolute',
    left: -3,
    top: -3,
  },
  now: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  condition: {
    paddingBottom: 4,
  },
  dateWrap: {
    paddingTop: 4,
  },
  pill: {
    height: 28,
    paddingLeft: 8,
    paddingRight: 10,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pillDark: {
    backgroundColor: colors['Neutral/slate-800'],
  },
  pillLight: {
    backgroundColor: colors['Neutral/gray-0'],
    borderWidth: 1,
    borderColor: colors['Neutral/slate-200'],
  },
});
