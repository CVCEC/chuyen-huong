import { Tabs } from 'expo-router/js-tabs';
import { View } from 'react-native';

import { BieuTuong, type TenBieuTuong } from '@/components/bieu-tuong';
import { useChu } from '@/i18n';
import { CHU, MAU } from '@/theme';

function Icon({ ten, focused }: { ten: TenBieuTuong; focused: boolean }) {
  return (
    <View style={{
      width: 50, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 2,
      borderColor: focused ? MAU.xanh : 'transparent', backgroundColor: focused ? MAU.xanhNhat : 'transparent',
    }}>
      <BieuTuong ten={ten} co={24} mau={focused ? MAU.xanhDam : MAU.xamDam} />
    </View>
  );
}

export default function TabLayout() {
  const chu = useChu();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: MAU.xanhDam,
        tabBarInactiveTintColor: MAU.xamDam,
        tabBarStyle: { backgroundColor: MAU.the, borderTopWidth: 2, borderTopColor: MAU.vien, height: 88, paddingTop: 6 },
        tabBarLabelStyle: { fontFamily: CHU.dam, fontSize: 12 },
        sceneStyle: { backgroundColor: MAU.nen },
      }}>
      <Tabs.Screen name="hoc" options={{ title: chu.tabHoc, tabBarIcon: ({ focused }) => <Icon ten="nha" focused={focused} /> }} />
      <Tabs.Screen name="on-tap" options={{ title: chu.tabOn, tabBarIcon: ({ focused }) => <Icon ten="the" focused={focused} /> }} />
      <Tabs.Screen name="tien-do" options={{ title: chu.tabTienDo, tabBarIcon: ({ focused }) => <Icon ten="cot" focused={focused} /> }} />
      <Tabs.Screen name="toi" options={{ title: chu.tabToi, tabBarIcon: ({ focused }) => <Icon ten="nguoi" focused={focused} /> }} />
    </Tabs>
  );
}
