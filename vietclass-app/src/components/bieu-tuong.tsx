import Svg, { Circle, Path, Rect } from 'react-native-svg';

/** Biểu tượng vẽ tay bằng SVG, đồng bộ với bản mẫu đã duyệt. */
export type TenBieuTuong =
  | 'loa' | 'mic' | 'sao' | 'lua' | 'dung' | 'khoa' | 'ruong' | 'x' | 'quay'
  | 'nha' | 'the' | 'cot' | 'nguoi' | 'tai' | 'chu' | 'tim' | 'sach' | 'dung-phat';

export function BieuTuong({ ten, co = 24, mau = '#003060' }: { ten: TenBieuTuong; co?: number; mau?: string }) {
  const p = { width: co, height: co, viewBox: '0 0 24 24' };
  switch (ten) {
    case 'loa':
      return (
        <Svg {...p}>
          <Path d="M4 9h4l5-4v14l-5-4H4z" fill={mau} />
          <Path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke={mau} strokeWidth={2} strokeLinecap="round" />
        </Svg>
      );
    case 'mic':
      return (
        <Svg {...p}>
          <Rect x={9} y={3} width={6} height={11} rx={3} fill={mau} />
          <Path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" fill="none" stroke={mau} strokeWidth={2.2} strokeLinecap="round" />
        </Svg>
      );
    case 'sao':
      return <Svg {...p}><Path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6L2.5 9.3l6.6-.8z" fill={mau} /></Svg>;
    case 'lua':
      return <Svg {...p}><Path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3-1-3 0-6 1-9z" fill={mau} /></Svg>;
    case 'dung':
      return <Svg {...p}><Path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={mau} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" /></Svg>;
    case 'khoa':
      return (
        <Svg {...p}>
          <Rect x={5} y={10.5} width={14} height={10} rx={2.5} fill={mau} />
          <Path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke={mau} strokeWidth={2.6} />
        </Svg>
      );
    case 'ruong':
      return (
        <Svg {...p}>
          <Path d="M3 10h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill={mau} />
          <Path d="M4 9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5z" fill={mau} opacity={0.75} />
          <Rect x={10} y={9} width={4} height={5} rx={1} fill="#fff" opacity={0.85} />
        </Svg>
      );
    case 'x':
      return <Svg {...p}><Path d="M6 6l12 12M18 6L6 18" stroke={mau} strokeWidth={3} strokeLinecap="round" /></Svg>;
    case 'quay':
      return <Svg {...p}><Path d="M15 5l-7 7 7 7" fill="none" stroke={mau} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></Svg>;
    case 'nha':
      return <Svg {...p}><Path d="M3 10.5L12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill={mau} /></Svg>;
    case 'the':
      return (
        <Svg {...p}>
          <Rect x={7} y={3} width={13} height={16} rx={2.5} fill="none" stroke={mau} strokeWidth={2.2} />
          <Path d="M4 7v12a2 2 0 0 0 2 2h10" fill="none" stroke={mau} strokeWidth={2.2} strokeLinecap="round" />
        </Svg>
      );
    case 'cot':
      return <Svg {...p}><Path d="M4 20V10M10 20V4M16 20v-7M22 20H2" fill="none" stroke={mau} strokeWidth={2.4} strokeLinecap="round" /></Svg>;
    case 'nguoi':
      return (
        <Svg {...p}>
          <Circle cx={12} cy={8} r={4} fill="none" stroke={mau} strokeWidth={2.2} />
          <Path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke={mau} strokeWidth={2.2} strokeLinecap="round" />
        </Svg>
      );
    case 'tai':
      return <Svg {...p}><Path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0M10 9a2 2 0 0 1 4 0" fill="none" stroke={mau} strokeWidth={2.4} strokeLinecap="round" /></Svg>;
    case 'chu':
      return <Svg {...p}><Path d="M5 19L11 5h2l6 14M8 14h8" fill="none" stroke={mau} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></Svg>;
    case 'tim':
      return <Svg {...p}><Path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" fill={mau} /></Svg>;
    case 'sach':
      return <Svg {...p}><Path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14" fill="none" stroke={mau} strokeWidth={2.2} strokeLinejoin="round" /></Svg>;
    case 'dung-phat':
      return <Svg {...p}><Rect x={6} y={6} width={12} height={12} rx={2} fill={mau} /></Svg>;
  }
}
