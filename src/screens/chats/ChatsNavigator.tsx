import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MessagesScreen from "./MessagesScreen";
import ChatScreen from "./ChatScreen";

const Stack = createNativeStackNavigator();

export const ChatsNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Messages" component={MessagesScreen} />
      <Stack.Screen name="Jay" component={ChatScreen} />
      <Stack.Screen name="John" component={ChatScreen} />
      <Stack.Screen name="Bob" component={ChatScreen} />
    </Stack.Navigator>
  );
}