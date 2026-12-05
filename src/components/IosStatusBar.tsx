import { StyleSheet, View } from 'react-native';
import Cellular from '../../assets/figma/status-cellular.svg';
import Wifi from '../../assets/figma/status-wifi.svg';
import Battery from '../../assets/figma/status-battery.svg';
import CellularLight from '../../assets/figma/status-cellular-light.svg';
import WifiLight from '../../assets/figma/status-wifi-light.svg';
import BatteryLight from '../../assets/figma/status-battery-light.svg';
import { AppText } from './AppText';
import { colors } from '../tokens';

export type StatusBarTheme = 'Dark' | 'Light';

type Props = {
  Theme?: StatusBarTheme;
};

export function IosStatusBar({ Theme = 'Dark' }: Props) {
  const light = Theme === 'Light';
  return (
    <View style={styles.bar} pointerEvents="none">
      <View style={styles.island} />
      <AppText
        size={17}
        weight="semibold"
        leading={22}
        color={light ? colors['Neutral/gray-900'] : colors['Neutral/gray-0']}
        style={styles.time}
      >
        9:41
      </AppText>
      <View style={styles.indicators}>
        <View style={styles.cellular}>
          {light ? <CellularLight /> : <Cellular width={17.6} height={12} />}
        </View>
        <View style={styles.wifi}>
          {light ? <WifiLight /> : <Wifi width={14} height={10.5} />}
        </View>
        <View style={styles.battery}>
          {light ? <BatteryLight /> : <Battery width={26.5} height={13} />}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 62,
    width: 402,
  },
  island: {
    position: 'absolute',
    left: 138,
    top: 11,
    width: 126,
    height: 37,
    borderRadius: 24,
    backgroundColor: '#000000',
  },
  time: {
    position: 'absolute',
    left: 64,
    top: 22.5,
    width: 60,
    height: 22,
    textAlign: 'center',
  },
  indicators: {
    position: 'absolute',
    left: 286,
    top: 26.5,
    width: 77,
    height: 13,
  },
  cellular: {
    position: 'absolute',
    left: 0,
    top: 13 * 0.0385,
  },
  wifi: {
    position: 'absolute',
    left: 77 * 0.3571,
    top: 13 * 0.1538,
  },
  battery: {
    position: 'absolute',
    left: 77 * 0.6558,
    top: 13 * 0.0385,
  },
});
