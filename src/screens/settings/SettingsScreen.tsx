import React from 'react';
import { View, Text, Button, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface SettingsScreenProps {
    onLogout: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ onLogout }) => {
    const navigation = useNavigation<any>();
    return (
        <View style={{ flex: 1, backgroundColor: '#fff', padding: 24 }}>
            <View style={{ marginBottom: 16 }}>
                <TouchableOpacity
                    style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderColor: '#eee' }}
                    onPress={() => navigation.navigate('Device')}
                >
                    <Text style={{ fontSize: 18, flex: 1 }}>Device</Text>
                </TouchableOpacity>
            </View>
            <View style={{ marginBottom: 16 }}>
                <TouchableOpacity
                    style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderColor: '#eee' }}
                    onPress={() => navigation.navigate('Account')}
                >
                    <Text style={{ fontSize: 18, flex: 1 }}>Account</Text>
                </TouchableOpacity>
            </View>
            <View style={{ flex: 1 }} />
            <Button title="Logout" color="#d9534f" onPress={onLogout} />
        </View>
    );
};

export default SettingsScreen;
