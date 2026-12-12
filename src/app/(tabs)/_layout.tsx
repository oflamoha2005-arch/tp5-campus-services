import { Tabs } from 'expo-router';

export default function OngletsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#003796',
        headerStyle: { backgroundColor: '#003796' },
        headerTintColor: '#ffffff',
        // Le TP ne demande pas d'icones : on affiche seulement les libelles.
        tabBarIcon: () => null,
        tabBarLabelStyle: { fontSize: 13 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Accueil' }} />
      <Tabs.Screen name="services" options={{ title: 'Services' }} />
      <Tabs.Screen name="infos" options={{ title: 'Infos' }} />
    </Tabs>
  );
}
