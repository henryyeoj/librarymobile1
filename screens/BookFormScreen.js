import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function BookFormScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState(''); // YYYY-MM-DD
  const [genre, setGenre] = useState('');

  const onSubmit = () => {
    if (!title || !author || !isbn || !publishedDate || !genre) {
      Alert.alert('Missing fields', 'Please fill out all fields.');
      return;
    }
    navigation.navigate('Confirmation', {
      title,
      author,
      isbn,
      published_date: publishedDate,
      genre,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Enter Book Details</Text>

      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="e.g., Clean Code" />

      <Text style={styles.label}>Author</Text>
      <TextInput style={styles.input} value={author} onChangeText={setAuthor} placeholder="e.g., Robert C. Martin" />

      <Text style={styles.label}>ISBN</Text>
      <TextInput style={styles.input} value={isbn} onChangeText={setIsbn} placeholder="e.g., 978-0132350884" />

      <Text style={styles.label}>Published Date (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={publishedDate} onChangeText={setPublishedDate} placeholder="e.g., 2008-08-01" />

      <Text style={styles.label}>Genre</Text>
      <TextInput style={styles.input} value={genre} onChangeText={setGenre} placeholder="Fiction / Non-Fiction / ..." />

      <Button title="Submit" onPress={onSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  label: { fontSize: 14, marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 8 },
});