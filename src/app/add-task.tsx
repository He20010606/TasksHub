import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const BG = 'https://img.magnific.com/free-vector/isometric-time-management-concept-illustrated_52683-55534.jpg?semt=ais_hybrid&w=740&q=80';
const BANNER = 'https://static.vecteezy.com/system/resources/previews/016/921/110/non_2x/business-task-management-illustration-concept-on-white-background-vector.jpg';

export default function AddTaskScreen() {
  const [taskName, setTaskName] = useState('');
  const [taskDescription, setDescription] = useState('');

  const saveTask = async () => {
    if (!taskName.trim() || !taskDescription.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    try {
      const existing = await AsyncStorage.getItem('tasks');
      const tasks = existing ? JSON.parse(existing) : [];
      tasks.push({ id: Date.now().toString(), taskName, taskDescription });
      await AsyncStorage.setItem('tasks', JSON.stringify(tasks));

      await Notifications.scheduleNotificationAsync({
        content: { title: 'Task Saved Successfully! 📚', body: `Don't forget to complete your ${taskName}.` },
        trigger: null,
      });
      router.back();
    } catch (error) {
      console.error('Failed to save task', error);
    }
  };

  return (
    <ImageBackground source={{ uri: BG }} style={styles.bg} imageStyle={{ opacity: 0.25 }}>
      <View style={styles.container}>
        <Image source={{ uri: BANNER }} style={styles.banner} />
        <Text style={styles.label}>Task Name</Text>
        <TextInput style={styles.input} value={taskName} onChangeText={setTaskName} placeholder="Task name" />
        <Text style={styles.label}>Task Description</Text>
        <TextInput
          style={[styles.input, styles.area]}
          value={taskDescription}
          onChangeText={setDescription}
          placeholder="Task description"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
        <TouchableOpacity style={styles.button} onPress={saveTask}>
          <Text style={styles.buttonText}>Save Task</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 16 },
  banner: { width: '100%', height: 180, borderRadius: 12, borderWidth: 1, borderColor: '#aab', marginBottom: 20 },
  label: { fontWeight: 'bold', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 6, padding: 10, marginBottom: 14, backgroundColor: '#fff', color: '#000' },
  area: { height: 100 },
  button: { backgroundColor: 'green', padding: 15, borderRadius: 6, alignItems: 'center', marginTop: 'auto', marginBottom: 30 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});