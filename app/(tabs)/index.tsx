import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  // State to control the visibility of the full-screen image viewer
  const router = useRouter();
  const [isProfileModalVisible, setProfileModalVisible] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-black">
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pt-2 pb-2">
        <Image 
          source={require('../../assets/iris.jpeg')} 
          className="h-12 w-28" 
          resizeMode="contain" 
        />
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={28} color="#7b71ff" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Profile Section */}
        <Text className="text-white text-lg font-inter-bold mt-4 mb-4">Profile</Text>
        <TouchableOpacity onPress={() => router.push('../pages/profile')} className="bg-[#121212] rounded-2xl p-4 flex-row items-center">
          
          {/* --- NEW: Wrapped image in TouchableOpacity to open Modal --- */}
          <TouchableOpacity onPress={() => setProfileModalVisible(true)}>
            <Image
              source={require('../../assets/my-img.jpeg')} 
              className="w-20 h-20 rounded-full"
              resizeMode="cover" 
            />
          </TouchableOpacity>
          {/* ----------------------------------------------------------- */}
          <View className="ml-4 flex-1">
            <Text className="text-white text-base font-inter-semibold">Aman Kumar Sheoran</Text>
            <Text className="text-white text-base mt-3">M C A, 3rd Year, 6th Semester</Text>
            <Text className="text-white text-base  mt-3">Mathematical and
Computational Sciences</Text>
          </View>
          <Feather name="chevron-right" size={40} color="#7b71ff" />
        </TouchableOpacity>

        {/* Dashboard Section */}
        <Text className="text-white text-xl font-inter-bold mt-2 mb-2">Dashboard</Text>
        <View className="flex-row justify-between">
          
          <View className="bg-[#121212] rounded-2xl p-4 w-[48%] h-32 justify-center">
            <View className="flex-row justify-between items-start w-full absolute top-4 left-4">
              <View className="flex-row items-center">
                <Text className="text-[#7b71ff] font-medium mr-1">Credits</Text>
                {/* <MaterialCommunityIcons name="google-analytics" size={14} color="#7b71ff" /> */}
                <Image
              source={require('../../assets/credit-icon.png')} 
              className="w-4 h-5"
              resizeMode="cover"
            />
              </View>
              <MaterialCommunityIcons name="swap-horizontal" size={20} color="#7b71ff" />
            </View>
            <View className="items-center mt-6">
              <Text className="text-white text-2xl font-bold">139</Text>
              <Text className="text-gray-400 text-sm mt-1">Major</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => router.push('../pages/hostel')} className="bg-[#121212] rounded-2xl p-4 w-[48%] h-32 justify-center">
            {/* <View className="bg-[#121212] rounded-2xl p-4 w-[48%] h-32 justify-center items-center"> */}
            <View className="flex-row justify-between items-start w-full absolute top-4 left-4">
              <View className="flex-row items-center">
                <Text className="text-[#7b71ff] font-medium mr-1">Hostel</Text>
                {/* <MaterialCommunityIcons name="google-analytics" size={14} color="#7b71ff" /> */}
                <Image
              source={require('../../assets/hostel-icon.png')} 
              className="w-6 h-6"
              resizeMode="cover"
            />
              </View>
              {/* <MaterialCommunityIcons name="swap-horizontal" size={20} color="#7b71ff" /> */}
            </View>
            <View className="items-center mt-6">
              <Text className="text-white text-lg text-center font-bold">Bhramagiri (New
PG Tower A)</Text>
              <Text className="text-gray-400 text-sm mt-1">Room Number A-628</Text>
            </View>
          {/* </View> */}
          </TouchableOpacity>
          
        </View>

        {/* Courses Section */}
        <Text className="text-white text-xl font-inter-bold mt-2 mb-2">Courses</Text>
        <TouchableOpacity className="bg-[#121212] rounded-2xl p-3 w-[60%]">
          <Text className="text-[#7b71ff] font-bold mb-2">MA699</Text>
          <Text className="text-gray-200 text-base font-medium text-center">Major Project II</Text>
          <Text className="text-gray-400 text-base text-center px-4 mt-2">Attendance not marked yet.</Text>
        </TouchableOpacity>

        {/* Favorite Screens Section */}
        <View className="flex-row items-center mt-6 mb-2">
          <Text className="text-white text-xl font-inter-bold mr-2 ">Favorite Screens</Text>
          {/* <Ionicons name="star" size={20} color="white" /> */}
          <Image
              source={require('../../assets/star-icon.png')} 
              className="w-9 h-9"
              resizeMode="cover"
            />
        </View>
        <TouchableOpacity className="bg-[#121212] rounded-2xl p-6 items-center w-[60%] ml-auto mr-auto mt-2">
          <View className="flex-row items-center">
            <Text className="text-white font-inter-bold mr-2 py-6">Add Favorite Screens</Text>
            <Feather name="plus" size={20} color="#7b71ff" />
          </View>
        </TouchableOpacity>

        {/* Announcements Section */}
        <Text className="text-gray-200 text-xl font-inter-bold mt-6 mb-2">Announcements</Text>
        <TouchableOpacity className="bg-[#121212] rounded-2xl p-4">
          <Text className="text-[#7b71ff] font-inter-bold mb-2">IRIS Information</Text>
          <Text className="text-gray-100 font-inter-bold leading-5">
            IMPORTANT NOTICE : ABOUT PROTECTING YOUR PRIVACY AND OUR INSTITUTIONAL DATA
          </Text>
          <Text className="text-gray-400 text-sm mt-4">Updated at: February 28, 2026 - 00:13 AM</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Floating Action Button (Chat) */}
      <TouchableOpacity className="absolute bottom-6 right-5 bg-[#7b71ff] w-16 h-16 rounded-3xl justify-center items-center shadow-lg">
        <Ionicons name="chatbubble" size={28} color="white" />
      </TouchableOpacity>

      {/* --- NEW: Full Screen Profile Image Modal --- */}
      <Modal
        visible={isProfileModalVisible}
        transparent={false}
        animationType="fade" // Or "slide" depending on preference
        onRequestClose={() => setProfileModalVisible(false)} // Handles physical back button on Android
      >
        <SafeAreaView className="flex-1 bg-black">
          {/* Modal Header */}
          <View className="flex-row items-center px-5 py-4">
            <TouchableOpacity 
              onPress={() => setProfileModalVisible(false)} 
              className="p-2 -ml-2"
            >
              <Ionicons name="arrow-back" size={14} color="#7b71ff" />
            </TouchableOpacity>
            <Text className="text-white text-sm font-inter-semibold ml-4">Profile</Text>
          </View>

          {/* Full Screen Image */}
          <View className="flex-1 justify-center items-center bg-black pb-20">
            <Image
              source={require('../../assets/my-img.jpeg')}
              className="w-full h-[70%]"
              resizeMode="cover" // Ensures the image isn't cropped while fitting the screen
            />
          </View>
        </SafeAreaView>
      </Modal>

    </SafeAreaView>
  );
}