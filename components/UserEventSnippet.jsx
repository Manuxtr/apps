import { themeColors } from "@/utils/theme.utils";
import Feather from "@expo/vector-icons/Feather";
import { Image, Pressable, StyleSheet, TouchableOpacity, View ,Link,ActivityIndicator, Alert} from "react-native";
import { db } from "@/config/firebase.config";
import { doc, deleteDoc } from "firebase/firestore";
import { useState } from "react";


export  function UserEventSnippet({eventData,boxWidth}){
    const [isLoading,setIsLoading]=useState(true);

    const handleDeleteEvent= async()=>{
        setIsLoading(true);
        try{
            await deleteDoc(doc(db,"events",eventData.id));
            Alert.alert("succesful",
            "Event deleted succesfully"
            [{text:"okay"}]);
          
        }catch(error){
            Alert.alert("error",
                "Action could not be completed"
                [{text:"Dismiss"}])
        }
        setIsLoading(false);
    }
    return(
        <View style={{
            position:"relative",
            width:boxWidth,
            height:160,
            borderRadius:8
            }}>
               
            <Image
            style={{  width:boxWidth,
            height:160,
            borderRadius:8,
            resizeMode:"cover"
            }}
            source={{uri:eventData.data.imgUrl}}
            />    

            <View style={styles.ctaBlock}>
                <TouchableOpacity onPress={handleDeleteEvent} style={styles.ctaBorder}>
                    {isLoading 
                ?<ActivityIndicator size="small" color="#0000ff" />

                :    <Feather name="trash-2" size={24} color="black" />}
                </TouchableOpacity>
                <Link style={styles.ctaBorder}>
                    <View>
                        <Feather name="edit" size={24} color="black" />
                    </View>
                </Link>

                
            </View> 
         </View>
    )
}

const styles=StyleSheet.create({
    ctaBlock:{
        position:"absolute",
        bottom:4,
        right:4,
        display:"flex",
        flexDirection:"row",
        gap:12
    },
    ctaBorder:{
        height:42,
        width:42,
        borderRadius:50,
        BackgroundColor:themeColors.lightGreen,
        display:"flex",
        justifyContent:"center",
        alignItems:"center"
    }
})