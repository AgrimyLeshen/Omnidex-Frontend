import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import HomeScreen from '@/app/(tabs)/home';
import CatalogueScreen from '@/app/(tabs)/catalogue';
import ProfileScreen from '@/app/(tabs)/profile';
import FeedScreen from '@/app/(tabs)/feed';

import Home from "@/assets/icons/Home Icon.svg";
import Catalogue from "@/assets/icons/Catalogue Icon.svg";
import Profile from "@/assets/icons/Profile.svg";
import {Ionicons} from "@expo/vector-icons";

const Tab = createMaterialTopTabNavigator();

export default function TabLayout() {
    return (
        <Tab.Navigator
            tabBarPosition="bottom"
            screenOptions={{
                swipeEnabled: true,
                tabBarShowLabel: false,

                sceneStyle: {
                    flex: 1,
                    marginBottom: 0,
                    paddingBottom: 0,
                },

                tabBarIndicatorStyle: {
                    backgroundColor: '#91cacf',
                    height: 3,
                },

                tabBarStyle: {
                    backgroundColor: '#fff',
                    height: 55,
                    elevation: 0,
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarIcon: ({ color }) => (
                        <Home height={28} width={28} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Catalogue"
                component={CatalogueScreen}
                options={{
                    tabBarIcon: ({ color }) => (
                        <Catalogue height={28} width={28} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color }) => (
                        <Profile height={28} width={28} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Feed"
                component={FeedScreen}
                options={{
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="people-outline" size={28} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}