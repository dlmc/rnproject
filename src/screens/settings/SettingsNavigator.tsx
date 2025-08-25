import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SettingsScreen from "./SettingsScreen";
import DeviceScreen from "./DeviceScreen";
import AccountScreen from "./AccountScreen";
import ChannelScreen from "./ChannelScreen";

const Stack = createNativeStackNavigator();

export const SettingsNavigator = ({ onLogout }: {
    onLogout: () => void;
}) => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Settings">
        {props => <SettingsScreen {...props} onLogout={onLogout} />}
      </Stack.Screen>
      <Stack.Screen name="Account" component={AccountScreen} />
      <Stack.Screen name="Device" component={DeviceScreen} />
      <Stack.Screen name="Channel" component={ChannelScreen} />
    </Stack.Navigator>
  );
}