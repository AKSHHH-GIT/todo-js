import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

export default function DiaryScreen() {
  const [text, setText] = useState('');
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem('DIARY').then(d => d && setEntries(JSON.parse(d)));
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('DIARY', JSON.stringify(entries));
  }, [entries]);

  const addEntry = () => {
    if (!text.trim()) return;
    setEntries([
      { id: Date.now().toString(), text, date: new Date().toLocaleString() },
      ...entries,
    ]);
    setText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Diary</Text>

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Write your thoughts..."
        value={text}
        onChangeText={setText}
        multiline
      />

      <TouchableOpacity style={styles.btn} onPress={addEntry}>
        <Text style={styles.btnText}>Save Entry</Text>
      </TouchableOpacity>

      <FlatList
        data={entries}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.date}>{item.date}</Text>
            <Text>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 40 },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 },
  btn: { backgroundColor: '#f97316', padding: 10, borderRadius: 8 },
  btnText: { color: 'white', textAlign: 'center' },
  card: { borderWidth: 1, padding: 10, borderRadius: 8, marginVertical: 5 },
  date: { fontSize: 12, color: 'gray', marginBottom: 5 },
});
