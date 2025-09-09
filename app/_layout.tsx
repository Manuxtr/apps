import { Stack } from "expo-router";
import"./globals.css"


export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ 
        headerShown: false,
         }}/>

      <Stack.Screen
        name="index"
        options={{ 
        headerShown: false,
        title: "Home"
         }}/>

      <Stack.Screen
        name="about"
        options={{ 
        headerShown: false,
        title: "About Unipeers"
         }}/>

        <Stack.Screen
        name="event-details/[id]"
        options={{ 
        headerShown: true,
        title: "Event Details"
         }}/>

        <Stack.Screen
        name="update-events/[uid]"
        options={{ 
        headerShown: true,
        title: "update Event"
         }}/>

    </Stack>
  )
}
