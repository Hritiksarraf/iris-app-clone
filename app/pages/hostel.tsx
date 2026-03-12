import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity,Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack,useRouter } from 'expo-router';

// A reusable component for the exact contact card styling
const ContactCard = ({ role, name, emails, phones }:any) => (
  <View className="bg-[#151515] rounded-3xl p-5 mb-4">
    <Text className="text-[#00e5ff] font-inter-semibold text-[13px] mb-3">{role}</Text>
    <Text className="text-white text-[15px] font-inter-bold mb-4">{name}</Text>
    
    <View className="flex-row items-start mb-4">
      <View className="w-6 items-center mr-2 mt-[2px]">
        <Feather name="mail" size={18} color="#7b71ff" />
      </View>
      <View>
        {emails.map((email:any, idx:any) => (
          <Text key={idx} className="text-white font-inter-semibold text-[15px] mb-1">{email}</Text>
        ))}
      </View>
    </View>

    <View className="flex-row items-start">
      <View className="w-6 items-center mr-2 mt-[2px]">
        <Feather name="phone-call" size={16} color="#7b71ff" />
      </View>
      <View>
        {phones.map((phone:any, idx:any) => (
          <Text key={idx} className="text-white font-inter-semibold text-[15px] mb-1">{phone}</Text>
        ))}
      </View>
    </View>
  </View>
);

export default function HostelDashboard() {
  const router = useRouter();
    const [isProfileModalVisible, setProfileModalVisible] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-black">
      <Stack.Screen options={{ headerShown: false }} />
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-6">
        <TouchableOpacity onPress={() => router.back()} className="mr-6 p-1 -ml-1">
          <Ionicons name="arrow-back" size={22} color="#7b71ff" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-inter-bold">Hostel Dashboard</Text>
      </View>

      {/* Scrollable Tabs */}
      <View className="mb-6">
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          <TouchableOpacity className="bg-[#7b71ff] rounded-[14px] px-6 py-[10px] mr-3 justify-center items-center">
            <Text className="text-white font-inter-semibold text-[15px]">Home</Text>
          </TouchableOpacity>
          <TouchableOpacity className="px-4 py-[10px] mr-3 justify-center items-center">
            <Text className="text-white font-inter-medium text-[15px]">Mess Menu</Text>
          </TouchableOpacity>
          <TouchableOpacity className="px-4 py-[10px] mr-3 justify-center items-center">
            <Text className="text-white font-inter-medium text-[15px]">Allotments</Text>
          </TouchableOpacity>
          <TouchableOpacity className="px-4 py-[10px] justify-center items-center">
            <Text className="text-white font-inter-medium text-[15px]">Complaints</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Hostel & Mess ID Card */}
        <View className="bg-[#151515] rounded-3xl p-5 mb-8">
          <Text className="text-white text-center font-inter-bold text-[15px] mb-5">Hostel & Mess ID Card</Text>
          
          <View className="flex-row items-center">
            {/* Avatar & ID */}
            <View className="items-center mr-5">
              <View className="bg-white rounded-full ">
                {/* Replace with actual image asset if needed */}
                <TouchableOpacity onPress={() => setProfileModalVisible(true)}>
                <Image
                  source={require('../../assets/my-img.jpeg')}
                  className="w-20 h-20 rounded-full"
                />
                </TouchableOpacity>
              </View>
              <Text className="text-white font-inter-semibold mt-3 text-[13px]">234CA007</Text>
            </View>

            {/* Details */}
            <View className="flex-1">
              <Text className="text-white text-base font-inter-bold mb-3">Aman Kumar Sheoran</Text>
              
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-white font-inter-semibold text-[15px] flex-1 mr-2 leading-5">
                  Bhramagiri (New
PG Tower A) Room A-628
                </Text>
                <MaterialCommunityIcons name="download" size={20} color="white" />
              </View>

              <View className="flex-row justify-between items-center">
                <View className="flex-1 mr-2">
                  <Text className="text-white font-inter-semibold text-[15px] leading-5 mb-2">
                    Block IV Mess (Block IV)
                  </Text>
                  {/* Non-veg square icon */}
                  <View className="w-4 h-4 border border-red-500 rounded-sm items-center justify-center">
                    <View className="w-2 h-2 bg-red-500 rounded-full" />
                  </View>
                </View>
                <MaterialCommunityIcons name="download" size={20} color="white" />
              </View>
            </View>
          </View>
        </View>

        {/* Section Title */}
        <View className="flex-row items-center mb-4">
          <Text className="text-white text-lg font-inter-bold mr-2">Hostel Authorities Contacts</Text>
          <Feather name="info" size={18} color="white" />
        </View>

        {/* Contact Cards */}
        <ContactCard 
          role="Hostel Block Warden"
          name="Mruthyunjaya Swamy K B"
          emails={['swamy_kbm@nitk.edu.in', 'swamy_kbm@nitk.edu.in']}
          phones={['9483006499', '08242473049']}
        />
        <ContactCard 
          role="Hostel Block Warden"
          name="Sourav Kanti Addya"
          emails={['souravkaddya@nitk.edu.in', 'souravkaddya@nitk.edu.in']}
          phones={['9437141181', '0824-247-3153']}
        />
        <ContactCard 
          role="Hostel Block Warden"
          name="AMARESWARARAO KAVURI"
          emails={['akavuri@nitk.edu.in', 'akavuri@nitk.edu.in']}
          phones={['9440760783']}
        />
        <ContactCard 
          role="Q&M Warden"
          name="Sandi Kumar Reddy"
          emails={['skreddy@nitk.edu.in', 'skreddy@nitk.edu.in']}
          phones={['9448721700', '08242473395']}
        />

      </ScrollView>

      {/* Floating Chat Button */}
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