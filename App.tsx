import { StatusBar, useColorScheme, View, Text, Button, TouchableOpacity } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import * as React from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreen';
import {ChatsNavigator} from './src/screens/chats/ChatsNavigator';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SettingsNavigator } from './src/screens/settings/SettingsNavigator';

const Stack = createNativeStackNavigator();

const Tab = createBottomTabNavigator();

function ContactsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
      <Text>Contacts (Coming soon)</Text>
    </View>
  );
}

function MeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
      <Text>Me (Coming soon)</Text>
    </View>
  );
}

// SettingsScreen now imported from its own file

function MainTabs({ onLogout }: { onLogout: () => void }) {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Chats" component={ChatsNavigator} options={{ headerShown: false }} />
      <Tab.Screen name="Contacts" component={ContactsScreen} />
      <Tab.Screen name="Me" component={MeScreen} />
      <Tab.Screen name="Settings" options={{ headerShown: false }}>
        {props => <SettingsNavigator {...props} onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!isLoggedIn ? (
            <Stack.Screen name="Login">
              {props => <LoginScreen {...props} onLogin={() => setIsLoggedIn(true)} />}
            </Stack.Screen>
          ) : (
            <Stack.Screen name="MainTabs">
              {props => <MainTabs {...props} onLogout={() => setIsLoggedIn(false)} />}
            </Stack.Screen>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
