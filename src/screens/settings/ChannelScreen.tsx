import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const ChannelScreen = () => {
  const navigation = useNavigation<any>();
  const [channels, setChannels] = useState([
    { id: '1', name: 'Channel 1', description: 'First channel' },
    { id: '2', name: 'Channel 2', description: 'Second channel' },
  ]);

  const addChannel = () => {
    const newId = (channels.length + 1).toString();
    setChannels([
      ...channels,
      { id: newId, name: `Channel ${newId}`, description: `Description for channel ${newId}` },
    ]);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={channels}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.channelItem}>
            <Text style={styles.channelName}>{item.name}</Text>
            <Text style={styles.channelDesc}>{item.description}</Text>
            <Text style={styles.channelId}>ID: {item.id}</Text>
          </View>
        )}
      />

      <TouchableOpacity onPress={addChannel} style={styles.addChannelRow}>
        <Text style={styles.addChannelText}>+ Add Channel</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  addChannelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  addChannelText: {
    fontSize: 18,
    color: '#007bff',
    fontWeight: 'bold',
  },
  channelItem: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  channelName: { fontSize: 18, fontWeight: 'bold' },
  channelDesc: { fontSize: 14, color: '#666' },
  channelId: { fontSize: 12, color: '#aaa' },
});

export default ChannelScreen;
