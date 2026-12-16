import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      const stored = await AsyncStorage.getItem('studentProfile');
      if (stored) {
        const data = JSON.parse(stored);
        setStudentName(data.name || '');
        setStudentId(data.id || '');
        setProfileImage(data.imageUri || null);
      }
    } catch (error) {
      console.error('Failed to load profile data', error);
    }
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Required', "You've refused to allow this app to access your photos!");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) setProfileImage(result.assets[0].uri);
  };

  const saveProfileData = async () => {
    if (!studentName.trim() || !studentId.trim()) {
      Alert.alert('Error', 'Please enter both Name and Student ID.');
      return;
    }
    try {
      await AsyncStorage.setItem('studentProfile', JSON.stringify({ name: studentName, id: studentId, imageUri: profileImage }));
      Alert.alert('Success', 'Profile details saved successfully!');
    } catch (error) {
      console.error('Failed to save profile', error);
    }
  };

  const clearAllData = async () => {
    try {
      await AsyncStorage.clear();
      setStudentName('');
      setStudentId('');
      setProfileImage(null);
      Alert.alert('Success', 'All local data has been wiped.');
    } catch (error) {
      console.error('Failed to clear storage', error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={pickImage} style={styles.imageContainer}>
        <Image source={{ uri: profileImage ?? 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }} style={styles.avatar} />
        <View style={styles.badge}>
          <Text style={styles.white}>✎</Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.title}>Student Profile</Text>
      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} value={studentName} onChangeText={setStudentName} placeholder="John Doe" />
      <Text style={styles.label}>Student ID</Text>
      <TextInput style={styles.input} value={studentId} onChangeText={setStudentId} placeholder="CS/2020/001" />

      <TouchableOpacity style={[styles.button, { backgroundColor: '#007bff' }]} onPress={saveProfileData}>
        <Text style={styles.white}>Save Details</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, { backgroundColor: 'red' }]} onPress={clearAllData}>
        <Text style={styles.white}>Clear All Tasks</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, backgroundColor: '#fff' },
  imageContainer: { alignSelf: 'center', marginVertical: 16 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  badge: { position: 'absolute', right: 0, bottom: 0, backgroundColor: '#007bff', borderRadius: 14, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  label: { fontWeight: 'bold', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 6, padding: 10, marginBottom: 14, color: '#000' },
  button: { padding: 14, borderRadius: 6, alignItems: 'center', marginBottom: 10 },
  white: { color: '#fff', fontWeight: 'bold' },
});