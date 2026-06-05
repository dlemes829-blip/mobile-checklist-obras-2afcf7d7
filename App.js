import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { saveNexusEvent } from "./src/lib/supabaseRest";

export default function App() {
  const [items, setItems] = useState(["Check-in da manha", "Lembrete de remedio", "Contato de apoio"]);
  const [text, setText] = useState("");

  const addItem = async () => {
    if (!text.trim()) return;
    setItems([text.trim(), ...items]);
    await saveNexusEvent("item_added", { title: text.trim() });
    setText("");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.orb}><Ionicons name="sparkles" size={42} color="#06111F" /></View>
        <Text style={styles.title}>mobile checklist obras</Text>
        <Text style={styles.subtitle}>App Expo Go com dados, rotinas e Supabase pronto.</Text>
        <View style={styles.inputRow}>
          <TextInput value={text} onChangeText={setText} placeholder="Nova tarefa" placeholderTextColor="#7091B2" style={styles.input} />
          <TouchableOpacity style={styles.addButton} onPress={addItem}><Text style={styles.addText}>+</Text></TouchableOpacity>
        </View>
        {items.map((item) => <View key={item} style={styles.card}><Ionicons name="checkmark-circle-outline" size={22} color="#8FD3FF" /><Text style={styles.cardText}>{item}</Text></View>)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#07111F" },
  container: { padding: 24, gap: 16, alignItems: "stretch" },
  orb: { alignSelf: "center", width: 104, height: 104, borderRadius: 52, alignItems: "center", justifyContent: "center", backgroundColor: "#8FD3FF", marginTop: 18 },
  title: { color: "#EDF6FF", fontSize: 32, lineHeight: 38, textAlign: "center", fontWeight: "900" },
  subtitle: { color: "#AFC7DD", fontSize: 17, lineHeight: 24, textAlign: "center" },
  display: { minHeight: 76, borderRadius: 8, borderWidth: 1, borderColor: "#284A69", backgroundColor: "#0D1E33", padding: 16, justifyContent: "center" },
  displayText: { color: "#EDF6FF", fontSize: 36, textAlign: "right", fontWeight: "800" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  key: { width: "23%", minHeight: 58, borderRadius: 8, alignItems: "center", justifyContent: "center", backgroundColor: "#173657" },
  keyText: { color: "#EDF6FF", fontSize: 22, fontWeight: "900" },
  history: { color: "#AFC7DD", fontSize: 15 },
  inputRow: { flexDirection: "row", gap: 10 },
  input: { flex: 1, minHeight: 52, borderRadius: 8, borderWidth: 1, borderColor: "#284A69", backgroundColor: "#0D1E33", color: "#EDF6FF", paddingHorizontal: 14, fontSize: 16 },
  addButton: { width: 52, borderRadius: 8, alignItems: "center", justifyContent: "center", backgroundColor: "#34D399" },
  addText: { color: "#06111F", fontSize: 28, fontWeight: "900" },
  card: { flexDirection: "row", alignItems: "center", gap: 10, borderRadius: 8, borderWidth: 1, borderColor: "#254766", backgroundColor: "#0D1E33", padding: 14 },
  cardText: { color: "#DDEEFF", fontSize: 16, flex: 1 },
});
