import { Tabs } from 'expo-router';
import { Image, Text } from 'react-native'; // <-- Added Text here

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#7b71ff', // The purple accent color
        tabBarInactiveTintColor: 'white',
        tabBarStyle: {
          backgroundColor: '#000000',
          borderTopWidth: 0,
          height: 65, // <-- Increases the overall height of the bar
          paddingBottom: 5, // <-- Lifts the text up so it doesn't hit the bottom screen edge
          paddingTop: 5, // <-- Adds space above the icons
        },
        // Replace static tabBarLabelStyle with a custom label function
        tabBarLabel: ({ focused, color, children }) => (
          <Text 
            style={{ 
              color: color, 
              fontSize: focused ? 16 : 13, // <-- 16 when focused, 13 when inactive
              fontWeight: '500' 
            }}
          >
            {children}
          </Text>
        ),
        headerShown: false, // Hide default header to build a custom one
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Image 
              source={focused ? require('../../assets/home-icon-2.png') : require('../../assets/home-icon.png')} 
              style={{ width: 32, height: 32 }} 
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Categories',
          tabBarIcon: ({ color, focused }) => (
            <Image 
              source={focused ? require('../../assets/cat-icon-2.png') : require('../../assets/cat-icon.png')} 
              style={{ width: 32, height: 32 }} 
              resizeMode="cover"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="three"
        options={{
          title: 'More',
          tabBarIcon: ({ color, focused }) => (
            <Image 
              source={focused ? require('../../assets/more-icon-2.png') : require('../../assets/more-icon.png')} 
              style={{ width: 32, height: 32 }} 
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tabs>
  );
}