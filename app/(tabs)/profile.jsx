import { Seperator } from "@/components/ListSeperator";
import { UserEventSnippet } from "@/components/UserEventSnippet";
import { db } from "@/config/firebase.config";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Link ,useRouter} from "expo-router";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Dimensions, FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaProvider ,SafeAreaView} from "react-native-safe-area-context";
import { signOut } from "firebase/auth";
import { auth } from "@/config/firebase.config";
import { useContext } from "react";
import { AuthContext } from "@/config/context.config";

// 24 IS USED FOR PADDING ,16 FOR GAP,4 MEANT FOR UNACCOUNTED SPACES
const screenwidth = Dimensions.get("window").width - 24 -16 - 4

export default function Profile(){
const { currentUser } = useContext(AuthContext);
  const [userEvents,setUserEvents] = useState([]);
  const [isLoading,setIsLoading] = useState(false)

  const router = useRouter();

  // signout procedure
  const handleSignOut = async () => {
    setIsLoading(true);
    try {
      await signOut(auth)
      .then(() => {
        router.replace("/signin")

      })
    } catch (error) {
      Alert.alert(
        "message",
        "unknown error!",
        [{text:"Try again"}]
      )
      console.log("Error",error)
      setIsLoading(false)
    }
  }
 
  useEffect(() => {
    const handleFetchUserEvents = async () => {
      const reData = [];

      const q = query(
        collection(db,"events","user"),
        where("createdBy","==",currentUser.uid)
      );

     
      onSnapshot(q,(onSnap) => {
        onSnap.docs.forEach((doc) => reData.push({
          id:doc.id,
          data:doc.data()
        }));
        setUserEvents(reData);
      });
    }

    // call and execute function
    handleFetchUserEvents();
  },[currentUser]);
  
  console.log(userEvents)
  return(
    <SafeAreaProvider>
      <SafeAreaView style={{paddingHorizontal:12}} className="flex gap-6">
  
        {/* header section */}
        <View className="flex items-center">
          <Image
          style={{width:86,height:86}}
          source={require("../../assets/images/user.png")}
          alt="demo user profile pic"
          />
          <Text className="font-bold">Ademola Sulieman</Text>
          <Text className="text-stone-600 tracking-widest">@adesule</Text>
        </View>
          <View className="flex flex-row items-center gap-6 mt-3 justify-center">
         <Link href={"/"} className=" flex flex-row items-center px-2 py-2 rounded-md bg-teal-700">
            <View className=" flex flex-row items-center gap-3" >
              <FontAwesome name="pencil-square-o" size={24} color="white"/>
              <Text className="text-lg font-semibold text-white">Update profile</Text>
            </View>
         </Link>

          <Pressable onPress={handleSignOut} className=" py-2 rounded-md bg-red-700 gap-3">
            {isLoading ? <ActivityIndicator size="small" color="white" /> :
              <View className="flex flex-row items-center px-3">   
              <MaterialIcons name="logout" size={24} color="white"/>
              <Text className="text-lg font-semibold text-white">Sign out</Text>
            </View>}
         </ Pressable>
          
        </View>
        {/*body section  */}
        <View className=" flex gap-3 border border-stone-300 rounded-md p-4">
          {/*this view is  aparent  */}
          <View className="flex flex-row justify-between">
              <Text className="text-stone-600 tracking-wider text-lg">Account Email</Text>
              <Text className="text-md text-stone-800">{currentUser ?.email}</Text>
          </View>

                {/* bottom section */}

          <View className="flex flex-row justify-between">
              <Text className="text-stone-600 tracking-wider text-lg">Department</Text>
              <Text className="text-md text-stone-800">Computer Engineering</Text>
          </View>

          <View className="flex flex-row justify-between">
              <Text className="text-stone-600 tracking-wider text-lg">Faculty</Text>
              <Text className="text-md text-stone-800">Engineering</Text>
          </View>

          <View className="flex flex-row justify-between">
              <Text className="text-stone-600 tracking-wider text-lg">Institution</Text>
              <Text className="text-md text-stone-800">Amodu Bello University Zaria</Text>
          </View>
          
        </View> 
        <View >
           <Text style={{fontSize:24,marginBottom:16}}>My Events</Text>
           
            <FlatList
           
              data={userEvents}
              renderItem={({item}) => {
              return(
                <UserEventSnippet 
                 boxWidth={screenwidth/3} 
                  eventData={item}
               />
               )
              }}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item}
              ItemSeparatorComponent={() => <Seperator h={0} w={8}/>} 
            />
          </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}