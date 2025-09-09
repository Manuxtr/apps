import { db } from "@/config/firebase.config";
import { themeColors } from "@/utils/theme.utils";
import Feather from "@expo/vector-icons/Feather";
import { deleteDoc, doc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Image, Link, StyleSheet, TouchableOpacity, View } from "react-native";


// get id of event
// perform getdoc
// set data to state
// performm update


export  function UserEventSnippet({ eventData,boxWidth}){
    const [isLoading,setIsLoading]=useState(false);
    const [data,setData]=useState(undefined);

    useEffect(()=>{
        setData(eventData)
    },[eventData])

    const handleDeleteEvent= async()=>{
        setIsLoading(true);
        try{
            await deleteDoc(doc(db,"events",data.id));
            Alert.alert("succesful",
            "Event deleted succesfully"
            [{text:"okay"}]);
            setIsLoading(false);
            setData(undefined); 
          
        }catch(error){
            Alert.alert("error",
                "Action could not be completed"
                [{text:"Dismiss"}])
        }
        setIsLoading(false);
    }
    if(data !== undefined){
        return(
        <View style={{
            position:"relative",
            width:boxWidth,
            height:160,
            borderRadius:8
            }}>
               
            <Image
            style={{  
            width:boxWidth,
            height:160,
            borderRadius:8,
            resizeMode:"cover"
            }}
            source={{uri:data.data.imgUrl}}
            />    

            <View style={styles.ctaBlock}>
                <TouchableOpacity onPress={handleDeleteEvent} style={styles.ctaBorder}>
                    {isLoading 
                ?<ActivityIndicator size="small" color="#0000ff" />

                : <Feather name="trash-2" size={24} color="black" />}
                </TouchableOpacity>
                <Link href ="update-event[]"style={styles.ctaBorder}>
                    <View>
                        <Feather name="edit" size={24} color="black" />
                    </View>
                </Link>

                
            </View> 
         </View>
    )
    };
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