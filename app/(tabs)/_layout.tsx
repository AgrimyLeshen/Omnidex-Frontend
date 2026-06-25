import { Tabs } from 'expo-router';
import React from 'react';

import Catalogue from "@/assets/icons/Catalogue Icon.svg";
import Home from "@/assets/icons/Home Icon.svg";
import Profile from "@/assets/icons/Profile.svg";
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          backgroundColor: '#fff',
          borderColor: '#91cacf',
          borderTopWidth: 3,
          elevation: 0,
          height: 55,
          paddingTop: 8,
          paddingBottom: 10
        },
      }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home height={28} width={28} color={color}/>,
        }}
      />
      <Tabs.Screen
        name="catalogue"
        options={{
          title: 'Collection',
          tabBarIcon: ({ color }) => <Catalogue height={28} width={28} color={color}/>,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Profile height={28} width={28} color={color}/>,
        }}
      />
      <Tabs.Screen
        name="category/[category]"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
