import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

export default function TodoItem({ task, onDelete }: any) {
  return (
    <TouchableOpacity onPress={onDelete}>
      <Text style={styles.item}>{task}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#ddd",
    padding: 15,
    marginTop: 10,
    borderRadius: 5,
  },
});