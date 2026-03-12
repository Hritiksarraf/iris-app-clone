import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity,Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';

// A reusable component for the data fields to keep code clean
const InfoField = ({ label, value }:any) => (
  <View className="mb-5">
    <Text className="text-gray-300 text-[13px] font-inter mb-1">{label}</Text>
    <Text className="text-white text-[15px] font-inter-bold">{value}</Text>
  </View>
);

export default function ProfileScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Personal');
  const [isProfileModalVisible, setProfileModalVisible] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-black">
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-6">
        <TouchableOpacity onPress={() => router.back()} className="mr-6 p-1 -ml-1">
          <Ionicons name="arrow-back" size={22} color="#7b71ff" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-inter-bold">Profile</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Top Profile Card */}
        <View className="bg-[#151515] rounded-3xl p-5 mx-4 mb-6 flex-row items-center">
            <TouchableOpacity onPress={() => setProfileModalVisible(true)}>
          <Image
            source={require('../../assets/my-img.jpeg')} // Update path if needed
            className="w-[72px] h-[72px] rounded-full mr-4"
            resizeMode="cover"
          />
            </TouchableOpacity>
          <View className="flex-1">
            <Text className="text-white text-[16px] font-inter-bold mb-2">Aman Kumar Sheoran</Text>
            <Text className="text-gray-200 text-[14px] font-inter mb-2">M C A, 3rd Year, 6th Semester</Text>
            <Text className="text-gray-200 text-[14px] font-inter">Mathematical and
Computational Sciences</Text>
          </View>
        </View>

        {/* Tabs */}
        <View className="flex-row mx-4 border-b border-[#2a2a2a] mb-6">
          <TouchableOpacity 
            className={`flex-1 pb-3 items-center border-b-2 ${activeTab === 'Personal' ? 'border-[#7b71ff]' : 'border-transparent'}`}
            onPress={() => setActiveTab('Personal')}
          >
            <Text className={`text-[15px] ${activeTab === 'Personal' ? 'text-white font-inter-medium' : 'text-gray-400 font-inter'}`}>
              Personal
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className={`flex-1 pb-3 items-center border-b-2 ${activeTab === 'Academics' ? 'border-[#7b71ff]' : 'border-transparent'}`}
            onPress={() => setActiveTab('Academics')}
          >
            <Text className={`text-[15px] ${activeTab === 'Academics' ? 'text-white font-inter-medium' : 'text-gray-400 font-inter'}`}>
              Academics
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content Area */}
        <View className="px-5">
          {activeTab === 'Personal' ? (
            <View>
              <InfoField label="Father's Name" value="Saurav Kumar Sheoran" />
              <InfoField label="Date of Birth" value="03-06-2002" />
              <InfoField label="Gender" value="Male" />
              <InfoField label="Blood Group" value="AB+" />
              <InfoField label="Nationality" value="India" />
              <InfoField label="Religion" value="Hindu" />
              <InfoField label="Phone" value="8930460660" />
              <InfoField label="Parent's Phone Number" value="-" />
              <InfoField label="Email" value="amankumarsheoran@gmail.com" />
            </View>
          ) : (
            <View>
              <InfoField label="Roll Number" value="234CA007" />
              <InfoField label="Registration Number" value="2340309" />
              <InfoField label="Semester" value="8" />
              <InfoField label="Branch" value="Mathematical and
Computational Sciences" />
              <InfoField label="Degree" value="B Tech" />
              <InfoField label="Category" value="General" />
            </View>
          )}
        </View>

      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity className="absolute bottom-6 right-5 bg-[#7b71ff] w-16 h-16 rounded-3xl justify-center items-center shadow-lg">
        <Ionicons name="chatbubble" size={28} color="white" />
      </TouchableOpacity>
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