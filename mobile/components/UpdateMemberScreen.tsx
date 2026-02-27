import React, { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, ScrollView, 
  StyleSheet, Alert, ActivityIndicator, Switch 
} from 'react-native';
import { Edit3, User, Phone, MapPin, Save, Trash2 } from 'lucide-react-native';

const UpdateMemberScreen = ({ route, navigation }) => {
  const { id } = route.params; // The ID of the person to update
  const API_URL = `http://10.0.2.2:8080/youth_member_list/${id}/`;

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(null);

  // 1. Fetch existing data to populate the form
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setForm(data);
        setLoading(false);
      })
      .catch(() => {
        Alert.alert("Error", "Could not load member data");
        navigation.goBack();
      });
  }, [id]);

  const handleUpdate = async () => {
    setSubmitting(true);
    try {
      const response = await fetch(API_URL, {
        method: 'PUT', // Use PUT or PATCH for updates
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        Alert.alert("Success", "Information updated!", [
          { text: "OK", onPress: () => navigation.goBack() }
        ]);
      } else {
        throw new Error();
      }
    } catch (e) {
      Alert.alert("Update Failed", "Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <View style={styles.centered}><ActivityIndicator size="large" color="#4F46E5" /></View>;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.header}>
        <Edit3 color="#4F46E5" size={28} />
        <Text style={styles.title}>Edit Profile</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput 
          style={styles.input} 
          value={form.name} 
          onChangeText={(v) => setForm({...form, name: v})} 
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput 
          style={styles.input} 
          value={form.phone_number} 
          keyboardType="phone-pad"
          onChangeText={(v) => setForm({...form, phone_number: v})} 
        />

        <Text style={styles.label}>Living Location</Text>
        <TextInput 
          style={styles.input} 
          value={form.living_location} 
          onChangeText={(v) => setForm({...form, living_location: v})} 
        />
      </View>

      <Text style={styles.sectionTitle}>Welfare Status</Text>
      <View style={styles.card}>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Can afford meals?</Text>
          <Switch 
            value={form.can_afford_meal} 
            onValueChange={(v) => setForm({...form, can_afford_meal: v})} 
          />
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Can afford healthcare?</Text>
          <Switch 
            value={form.can_afford_healthcare} 
            onValueChange={(v) => setForm({...form, can_afford_healthcare: v})} 
          />
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.saveButton, submitting && { opacity: 0.7 }]} 
        onPress={handleUpdate}
        disabled={submitting}
      >
        {submitting ? <ActivityIndicator color="#FFF" /> : (
          <>
            <Save size={20} color="#FFF" />
            <Text style={styles.saveText}>Save Changes</Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 20 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 25, marginTop: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  card: { backgroundColor: '#FFF', padding: 16, borderRadius: 16, elevation: 2, marginBottom: 20 },
  label: { fontSize: 13, color: '#6B7280', marginBottom: 6, fontWeight: '600' },
  input: { backgroundColor: '#F3F4F6', padding: 12, borderRadius: 10, marginBottom: 15, fontSize: 16, color: '#1F2937' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#4B5563', marginBottom: 10 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  switchLabel: { fontSize: 15, color: '#374151' },
  saveButton: { 
    backgroundColor: '#4F46E5', height: 55, borderRadius: 12, 
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10,
    marginTop: 10, elevation: 3
  },
  saveText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});

export default UpdateMemberScreen;
