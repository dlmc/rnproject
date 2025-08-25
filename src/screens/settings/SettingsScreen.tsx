import React from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface SettingsScreenProps {
  onLogout: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ onLogout }) => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('Account')}>
          <Text style={styles.rowText}>Account</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.section}>
        <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('Device')}>
          <Text style={styles.rowText}>Device</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.section}>
        <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('Channel')}>
          <Text style={styles.rowText}>Channel</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.flexSpacer} />
      <Button title="Logout" color="#d9534f" onPress={onLogout} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
  },
  section: {
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  rowText: {
    fontSize: 16,
    flex: 1,
  },
  flexSpacer: {
    flex: 1,
  },
});

export default SettingsScreen;