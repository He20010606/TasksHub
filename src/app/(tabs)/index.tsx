import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const BG = 'https://img.magnific.com/free-vector/isometric-time-management-concept-illustrated_52683-55534.jpg?semt=ais_hybrid&w=740&q=80';

type Task = { id: string; taskName: string; taskDescription: string };

export default function DashboardScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = async () => {
    try {
      const stored = await AsyncStorage.getItem('tasks');
      setTasks(stored !== null ? JSON.parse(stored) : []);
    } catch (error) {
      console.error('Failed to load tasks', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  return (
    <ImageBackground source={{ uri: BG }} style={styles.bg} resizeMode="contain">
      <View style={styles.container}>
        <Text style={styles.heading}>Your Tasks</Text>
        <ScrollView style={styles.list}>
          {tasks.length === 0 ? (
            <Text style={styles.empty}>No tasks saved yet. Add one!</Text>
          ) : (
            tasks.map((task) => (
              <View key={task.id} style={styles.card}>
                <Text style={styles.name}>{task.taskName}</Text>
                <Text>{task.taskDescription}</Text>
              </View>
            ))
          )}
        </ScrollView>
        <TouchableOpacity style={styles.button} onPress={() => router.push('/add-task')}>
          <Text style={styles.buttonText}>+ Add New Task</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  list: { flex: 1 },
  empty: { fontStyle: 'italic', color: 'gray' },
  card: { backgroundColor: '#f7f7f7', padding: 14, borderRadius: 8, marginBottom: 10 },
  name: { color: 'blue', fontWeight: 'bold', marginBottom: 6 },
  button: { backgroundColor: 'green', padding: 15, borderRadius: 6, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});