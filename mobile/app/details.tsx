import { useLocalSearchParams } from 'expo-router';
import {
  Briefcase,
  CheckCircle2,
  Home,
  MapPin,
  Phone,
  User,
  Users,
  Wallet,
  XCircle
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const DetailScreen = () => {
  // Get the ID (pk) passed from the ListScreen
 const { id } = useLocalSearchParams(); 
	// var id = 1;
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMemberDetails();
  }, [id]);

  const fetchMemberDetails = async () => {
    try {
      const response = await fetch(`http://192.168.1.191:8080/youth_member_detail/${id}/`);
      if (!response.ok) throw new Error("Profile not found");
      const data = await response.json();
      setMember(data);
    } catch (error) {
      Alert.alert("Error", "Could not load member details.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <View style={styles.centered}><ActivityIndicator size="large" color="#4F46E5" /></View>;
  if (!member) return <View style={styles.centered}><Text>No data found.</Text></View>;

  return (
    <ScrollView style={styles.container}>
      {/* Header Profile Section */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarLarge}>
          <User size={40} color="#4F46E5" />
        </View>
        <Text style={styles.nameText}>{member.name}</Text>
        <Text style={styles.occupationText}>{member.occupation || "Unemployed"}</Text>
      </View>

      {/* Quick Action: Call */}
      <TouchableOpacity 
        style={styles.callButton} 
        onPress={() => Linking.openURL(`tel:${member.phone_number}`)}
      >
        <Phone size={20} color="#FFF" />
        <Text style={styles.callButtonText}>Call {member.phone_number}</Text>
      </TouchableOpacity>

      {/* Section: Personal Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Details</Text>
        <InfoItem icon={<Users size={18} color="#64748B" />} label="Age" value={`${member.age} years`} />
        <InfoItem icon={<MapPin size={18} color="#64748B" />} label="Location" value={member.living_location} />
        <InfoItem icon={<Briefcase size={18} color="#64748B" />} label="Education" value={member.education_level} />
        <InfoItem icon={<Users size={18} color="#64748B" />} label="Dependents" value={member.number_of_dependents} />
      </View>

      {/* Section: Financials */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Financial Status</Text>
        <InfoItem icon={<Wallet size={18} color="#64748B" />} label="Monthly Income" value={`${member.income_per_month}`} />
        <InfoItem icon={<Home size={18} color="#64748B" />} label="Property" value={member.owning_property ? member.property_type : "No Property"} />
      </View>

      {/* Section: Welfare Check (Booleans) */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Welfare Requirements</Text>
        <StatusItem label="Affords Daily Meals" status={member.can_afford_meal} />
        <StatusItem label="Affords Healthcare" status={member.can_afford_healthcare} />
      </View>
    </ScrollView>
  );
};

const InfoItem = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <View style={styles.infoLeft}>
      {icon}
      <Text style={styles.infoLabel}>{label}</Text>
    </View>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const StatusItem = ({ label, status }) => (
  <View style={styles.statusRow}>
    <Text style={styles.statusLabel}>{label}</Text>
    {status ? (
      <View style={styles.pillGreen}><CheckCircle2 size={14} color="#10B981" /><Text style={styles.pillTextGreen}>Yes</Text></View>
    ) : (
      <View style={styles.pillRed}><XCircle size={14} color="#EF4444" /><Text style={styles.pillTextRed}>No / Needs Aid</Text></View>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  profileHeader: { alignItems: 'center', padding: 30, backgroundColor: '#FFF', borderBottomLeftRadius: 32, borderBottomRightRadius: 32, elevation: 2 },
  avatarLarge: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  nameText: { fontSize: 22, fontWeight: 'bold', color: '#1E293B' },
  occupationText: { fontSize: 14, color: '#64748B', marginTop: 4 },
  callButton: { backgroundColor: '#4F46E5', margin: 20, height: 50, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  callButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  section: { backgroundColor: '#FFF', marginHorizontal: 20, marginBottom: 20, padding: 16, borderRadius: 16, elevation: 1 },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: '#94A3B8', textTransform: 'uppercase', marginBottom: 15, letterSpacing: 1 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  infoLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  infoLabel: { color: '#64748B', fontSize: 14 },
  infoValue: { color: '#1E293B', fontWeight: '600', flex: 1, textAlign: 'right' },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  statusLabel: { color: '#334155', fontWeight: '500' },
  pillGreen: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ECFDF5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, gap: 5 },
  pillRed: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEF2F2', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, gap: 5 },
  pillTextGreen: { color: '#047857', fontWeight: '700', fontSize: 12 },
  pillTextRed: { color: '#B91C1C', fontWeight: '700', fontSize: 12 }
});

export default DetailScreen;
