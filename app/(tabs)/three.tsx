import React, { useState } from 'react';
import { View, Text, Image, ScrollView,ActivityIndicator, TouchableOpacity, Modal,StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Three() {
  return (
    <SafeAreaView style={styles.container}>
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
      <View style={styles.loaderContainer}>
        <ActivityIndicator size={100} color="#ffffff" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});