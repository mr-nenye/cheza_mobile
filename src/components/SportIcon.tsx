import { StyleSheet, View } from 'react-native';
import Archery from '../../assets/figma/sport-archery.svg';
import Basketball from '../../assets/figma/sport-basketball.svg';
import Boxing from '../../assets/figma/sport-boxing.svg';
import Chess from '../../assets/figma/sport-chess.svg';
import Football from '../../assets/figma/sport-football.svg';
import Nfl from '../../assets/figma/sport-nfl.svg';
import Pool from '../../assets/figma/sport-pool.svg';
import Bowling from '../../assets/figma/sport-bowling.svg';

export type Sport = 'Archery' | 'Basketball' | 'Boxing' | 'Chess' | 'Football' | 'NFL' | 'Pool' | 'Bowling';

type Props = {
  Sport?: Sport;
};

const frames: Record<Sport, { width: number; height: number; top: number; Icon: typeof Football }> = {
  Archery: { width: 42, height: 40, top: 4, Icon: Archery },
  Basketball: { width: 40, height: 40, top: 4, Icon: Basketball },
  Boxing: { width: 42, height: 48, top: 4, Icon: Boxing },
  Chess: { width: 40, height: 48, top: 4, Icon: Chess },
  Football: { width: 40, height: 40, top: 4, Icon: Football },
  NFL: { width: 42, height: 40, top: 4, Icon: Nfl },
  Pool: { width: 40, height: 40, top: 4, Icon: Pool },
  Bowling: { width: 30, height: 32, top: 0, Icon: Bowling },
};

export function sportFrame(sport: Sport) {
  return frames[sport];
}

/** Sport icons. The asset hangs 4px below the frame so its baked shadow stays visible. */
export function SportIcon({ Sport = 'Football' }: Props) {
  const frame = frames[Sport];
  const Icon = frame.Icon;
  return (
    <View style={{ width: frame.width, height: frame.height }}>
      <View style={[styles.art, { top: frame.top }]}>
        <Icon />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  art: {
    position: 'absolute',
    left: 0,
  },
});
