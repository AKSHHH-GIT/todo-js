import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet
} from 'react-native';

export default function NotesScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem('NOTES').then(d => d && setNotes(JSON.parse(d)));
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('NOTES', JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!title && !content) return;
    setNotes([{ id: Date.now().toString(), title, content }, ...notes]);
    setTitle('');
    setContent('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Notes</Text>

      <TextInput style={styles.input} placeholder="Title" value={title} onChangeText={setTitle} />
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Write note..."
        value={content}
        onChangeText={setContent}
        multiline
      />

      <TouchableOpacity style={styles.btn} onPress={addNote}>
        <Text style={styles.btnText}>Add Note</Text>
      </TouchableOpacity>

      <FlatList
        data={notes}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.noteTitle}>{item.title}</Text>
            <Text>{item.content}</Text>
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
  btn: { backgroundColor: '#16a34a', padding: 10, borderRadius: 8 },
  btnText: { color: 'white', textAlign: 'center' },
  card: { borderWidth: 1, padding: 10, borderRadius: 8, marginVertical: 5 },
  noteTitle: { fontWeight: 'bold' },
});
