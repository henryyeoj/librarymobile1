import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { title, author, isbn, published_date, genre } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Submission Successful ✅</Text>
      <Text style={styles.item}>Title: {title}</Text>
      <Text style={styles.item}>Author: {author}</Text>
      <Text style={styles.item}>ISBN: {isbn}</Text>
      <Text style={styles.item}>Published Date: {published_date}</Text>
      <Text style={styles.item}>Genre: {genre}</Text>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  item: { fontSize: 16 },
});