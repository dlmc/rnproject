import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DeviceScreen = () => {
  const navigation = useNavigation<any>();
  const [devices, setDevices] = useState([
    { id: '1', name: 'Device 1', description: 'First device' },
    { id: '2', name: 'Device 2', description: 'Second device' },
  ]);

  const addDevice = () => {
    const newId = (devices.length + 1).toString();
    setDevices([
      ...devices,
      { id: newId, name: `Device ${newId}`, description: `Description for device ${newId}` },
    ]);
  };

  const handleBack = () => {
  navigation.navigate('Settings');
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={devices}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.deviceItem}>
            <Text style={styles.deviceName}>{item.name}</Text>
            <Text style={styles.deviceDesc}>{item.description}</Text>
            <Text style={styles.deviceId}>ID: {item.id}</Text>
          </View>
        )}
      />

      <TouchableOpacity onPress={addDevice} style={styles.addDeviceRow}>
        <Text style={styles.addDeviceText}>+ Add Device</Text>
      </TouchableOpacity>
    </View>
  );
// ...existing code...
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  addDeviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  addDeviceText: {
    fontSize: 18,
    color: '#007bff',
    fontWeight: 'bold',
  },
  deviceItem: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  deviceName: { fontSize: 18, fontWeight: 'bold' },
  deviceDesc: { fontSize: 14, color: '#666' },
  deviceId: { fontSize: 12, color: '#aaa' },
});

export default DeviceScreen;
