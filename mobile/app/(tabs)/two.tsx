import { router, useNavigation } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const ListScreen = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await fetch("http://192.168.1.191:8080/youth_member_list/");
        const data = await response.json();
        setMembers(data);
      } catch (error) {
        console.error("Error fetching members:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  const renderMember = ({ item }) => (
    <TouchableOpacity
      style={styles.listCard}
      onPress={() => router.push({
  pathname: '/details',
  params: { id: item.id },
})}
    >
      <View>
        <Text style={styles.memberName}>{item.name}</Text>
        <Text style={styles.memberSub}>{item.occupation}</Text>
      </View>
      <View
        style={item.can_afford_meal ? styles.dotGreen : styles.dotRed}
      />
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={members}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderMember}
        ListHeaderComponent={
          <Text style={styles.header}>Neighborhood Directory</Text>
        }
      />
    </View>
  );
};

export default ListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  listCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
  memberName: {
    fontSize: 18,
    fontWeight: '600',
  },
  memberSub: {
    fontSize: 14,
    color: '#666',
  },
  dotGreen: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: 'green',
  },
  dotRed: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: 'red',
  },
});
