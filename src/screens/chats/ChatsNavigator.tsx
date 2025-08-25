import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ChatsScreen from "./ChatsScreen";
import ChatScreen from "./ChatScreen";

const Stack = createNativeStackNavigator();

export const ChatsNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Chats" component={ChatsScreen} />
      <Stack.Screen name="Jay" component={ChatScreen} />
      <Stack.Screen name="John" component={ChatScreen} />
      <Stack.Screen name="Bob" component={ChatScreen} />
    </Stack.Navigator>
  );
}