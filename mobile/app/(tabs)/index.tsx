import { AlertTriangle, Home, Users } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';

const DashboardScreen = () => {
  const [stats, setStats] = useState({ total: 0, urgent: 0, homeless: 0 });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = async () => {
    try {
      // Note: Use your machine's IP instead of 192.168.1.191 for Android physical devices
      const response = await fetch("http://192.168.1.191:8080/youth_member_list/");
      const data = await response.json();
      
      setStats({
        total: data.length,
        urgent: data.filter(i => !i.can_afford_meal || !i.can_afford_healthcare).length,
        homeless: data.filter(i => i.owning_property === false).length
      });
    } catch (error) {
      console.error("Dashboard Fetch Error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchStats(); }, []);

  if (loading) return <ActivityIndicator size="large" style={styles.centered} />;

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => {setRefreshing(true); fetchStats();}} />}
    >
      <Text style={styles.header}>Community Impact</Text>
      
      <View style={styles.grid}>
        <View style={[styles.card, { borderLeftColor: '#4F46E5', borderLeftWidth: 4 }]}>
          <Users color="#4F46E5" size={24} />
          <Text style={styles.statNum}>{stats.total}</Text>
          <Text style={styles.statLabel}>Total Members</Text>
        </View>

        <View style={[styles.card, { borderLeftColor: '#EF4444', borderLeftWidth: 4 }]}>
          <AlertTriangle color="#EF4444" size={24} />
          <Text style={styles.statNum}>{stats.urgent}</Text>
          <Text style={styles.statLabel}>Urgent Needs</Text>
        </View>
      </View>

      <View style={styles.wideCard}>
        <Home color="#10B981" size={24} />
        <View style={{marginLeft: 15}}>
           <Text style={styles.statNum}>{stats.homeless}</Text>
           <Text style={styles.statLabel}>Individuals without property</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 20 },
  centered: { flex: 1, justifyContent: 'center' },
  header: { fontSize: 28, fontWeight: '800', color: '#111827', marginBottom: 25, marginTop: 40 },
  grid: { flexDirection: 'row', justifyContent: 'space-between' },
  card: { 
    backgroundColor: '#fff', padding: 20, borderRadius: 12, width: '47%',
    elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4
  },
  wideCard: { 
    backgroundColor: '#fff', padding: 20, borderRadius: 12, marginTop: 15,
    flexDirection: 'row', alignItems: 'center', elevation: 2 
  },
  statNum: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
  statLabel: { fontSize: 12, color: '#6B7280', textTransform: 'uppercase' },
  listCard: { 
    backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 10,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
  },
  dotRed: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#EF4444' },
  dotGreen: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#10B981' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#E5E7EB' },
  submitBtn: { backgroundColor: '#4F46E5', padding: 18, borderRadius: 10, alignItems: 'center' }
});
export default DashboardScreen;
