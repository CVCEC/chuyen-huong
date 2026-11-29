import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

import { MAU } from '@/theme';

/** Cảnh làng quê: trời xanh, mặt trời, mây, đồng lúa (như dải cảnh trên web). */
export function CanhLang({ cao = 260 }: { cao?: number }) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: MAU.troi }]}>
      <Svg width="100%" height="100%" viewBox={`0 0 400 ${cao}`} preserveAspectRatio="xMidYMax slice">
        <Circle cx={350} cy={60} r={46} fill={MAU.matTroi} />
        <Circle cx={350} cy={60} r={62} fill={MAU.matTroi} opacity={0.45} />
        <Ellipse cx={70} cy={70} rx={40} ry={12} fill="#fff" opacity={0.9} />
        <Ellipse cx={180} cy={100} rx={26} ry={9} fill="#fff" opacity={0.85} />
        <Path d={`M0 ${cao - 60} C80 ${cao - 84} 150 ${cao - 50} 230 ${cao - 68} C300 ${cao - 84} 350 ${cao - 64} 400 ${cao - 74} V${cao} H0z`} fill={MAU.luaSang} />
        <Path d={`M0 ${cao - 36} C90 ${cao - 54} 170 ${cao - 26} 260 ${cao - 42} C320 ${cao - 52} 370 ${cao - 40} 400 ${cao - 46} V${cao} H0z`} fill={MAU.lua} />
      </Svg>
    </View>
  );
}
