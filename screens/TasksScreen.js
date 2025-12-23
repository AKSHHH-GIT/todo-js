import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function TasksScreen() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [reminder, setReminder] = useState(null);
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('TASKS').then(data => {
      if (data) setTasks(JSON.parse(data));
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('TASKS', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([
      ...tasks,
      {
        id: Date.now().toString(),
        title: task,
        completed: false,
        reminder,
      },
    ]);
    setTask('');
    setReminder(null);
  };

  const toggleTask = id => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = id => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Task Reminder</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter task..."
        value={task}
        onChangeText={setTask}
      />

      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={addTask}>
          <Text style={styles.btnText}>Add</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnOutline} onPress={() => setShowDate(true)}>
          <Text style={styles.btnTextAlt}>Reminder</Text>
        </TouchableOpacity>
      </View>

      {showDate && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          onChange={(e, d) => {
            setShowDate(false);
            if (d) {
              setReminder(d);
              setShowTime(true);
            }
          }}
        />
      )}

      {showTime && (
        <DateTimePicker
          value={new Date()}
          mode="time"
          onChange={(e, t) => {
            setShowTime(false);
            if (t && reminder) {
              const r = new Date(reminder);
              r.setHours(t.getHours());
              r.setMinutes(t.getMinutes());
              setReminder(r);
            }
          }}
        />
      )}

      <FlatList
        data={tasks}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => toggleTask(item.id)}
            onLongPress={() => deleteTask(item.id)}
            style={styles.card}
          >
            <Text style={[styles.task, item.completed && styles.done]}>
              {item.title}
            </Text>
            {item.reminder && (
              <Text style={styles.reminder}>
                ⏰ {new Date(item.reminder).toLocaleString()}
              </Text>
            )}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 40 },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  input: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 },
  row: { flexDirection: 'row', gap: 10 },
  btn: { backgroundColor: '#4f46e5', padding: 10, borderRadius: 8, flex: 1 },
  btnOutline: { borderWidth: 1, padding: 10, borderRadius: 8, flex: 1 },
  btnText: { color: 'white', textAlign: 'center' },
  btnTextAlt: { textAlign: 'center' },
  card: { padding: 10, borderBottomWidth: 1 },
  task: { fontSize: 16 },
  done: { textDecorationLine: 'line-through', color: 'gray' },
  reminder: { fontSize: 12, color: 'gray' },
});
