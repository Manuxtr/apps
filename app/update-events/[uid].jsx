import { HowtoCreateEvent } from "@/assets/local-data/how-create-events";
import { schools } from "@/assets/local-data/school-list";
import { themeColors } from "@/utils/theme.utils";
import { doc ,getDoc,updateDoc} from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Platform, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import RNPickerSelect from 'react-native-picker-select';
import { db } from "../../config/firebase.config";
import { useLocalSearchParams, useRouter } from "expo-router";


export default function UpDateEvent() {
    const {uid} = useLocalSearchParams();  
    const router = useRouter();

    const [title,setTitle] = useState("");
    const [Description,setDescription] = useState("");
    const [venue,setVenue] = useState("");
    const [imgUrl,setimgUrl] = useState("");
    const [fee,setFee] = useState("");
    const [schoolOptions,setschoolOptions] = useState([]);
    const [selectedSchool,setselectedSchool] = useState(null);
    const [date,setDate] = useState(new Date());
    const [showPicker,setShowPicker] = useState(false);
    const [loading,setLoading] = useState(false);
  

    useEffect(() => {
       const fetchEventData = async () => {
        if(!uid) return;

        try {
            setLoading(false);
            const docRef = doc(db,"events", uid);
            const docSnap = await getDoc(docRef);

            if(docSnap.exists()){
                const data = docSnap.data();
                setTitle(data.title );
                setDescription(data.desc );
                setVenue(data.venue  );
                setFee(data.fee );
                setimgUrl(data.imgUrl );
                setselectedSchool(data.school );
                setDate(data.date ? new Date (data.date) : new Date());
            }else{
                Alert.alert("error","event not found");
            }
        } catch (error) {
            console.log("error fetching event data",error);
            Alert.alert("error","error fetching event data");
        }finally{
            setLoading(false);
        }
       };
       fetchEventData();
    },[uid]);

    // firebase handle update event
    const handleUpdateEvent = async () => {
        if(!title || !Description  || !selectedSchool){
            Alert.alert(
                "ERROR",
                "All fields are required",
                [{
                text:"Dismiss"
            }]);
            return;
        }

        try {
            setLoading(true);
            const docRef = doc(db,"events",uid);
            await updateDoc(docRef,{
                title,
                desc:Description,
                venue:venue,
                school:selectedSchool,
                date:date.getTime(),
                imgUrl:imgUrl,
                fee:fee,
                updatedAt: new Date().getTime(),
            });
        setLoading(false)
        Alert.alert(
            "success",
            "event updated successfully",
            [{text:"okay"}]
        );
        router.back();
        // set input data

        } catch (error) {
            console.log("an error was encountered",error)
            Alert.alert("error","failed to update event"
                
            );
            setLoading(false);
            
        }
    }

    // make a simple list of schools
    useEffect(() => {
        const list = schools.map(item => ({
            label: item.title,
            value: item.symbol,
        }));
        setschoolOptions(list);
    },[]);
  
    return(
        <View style={styles.main}>
                <Text className="text-black text-4xl font-bold">create an event</Text>
            <ScrollView contentContainerStyle={{gap:16}}>
                        {/* form */}
                <View className="bg-white flex gap-4 rounded-md p-3 ">
                    <View>
                        <Text className="text-sx text-neutral-500">Event Title:</Text>
                        <TextInput 
                        style={styles.input}
                        placeholder="TITLE OF YOUR EVENT"
                        value={title}
                        onChangeText={(text)=> setTitle(text)}
                        />
                    </View>
                        <View>
                        <Text className="text-sx text-neutral-500">Event fee:</Text>
                        <TextInput
                        keyboardType="numeric" 
                        style={styles.input}
                        placeholder="fee in naria"
                        value={fee}
                        onChangeText={(text)=> setFee(text)}
                        />
                    </View>
                    <View>
                        <Text className="text-sx text-neutral-500">Event Description:</Text>
                        <TextInput 
                        multiline={true}
                        style={styles.input}
                        placeholder="TITLE OF YOUR EVENT"
                        value={Description}
                        onChangeText={(text)=> setDescription(text)}
                        />
                    </View>
                           <View>
                        <Text className="text-sx text-neutral-500">image address:</Text>
                        <TextInput 
                        style={styles.input}
                        placeholder="image link address"
                        value={imgUrl}
                        onChangeText={(text)=> setimgUrl(text)}
                        />
                    </View>

                    {/* <View>
                       <TouchableOpacity 
                       onPress={() => setShowPicker(true)}
                       style={styles.picker}
                       className="flex flex-row justify-between items-center">
                        <Text className="font-bold text-lg  text-neutral-100">{formatTimestampToDate(date)}</Text>
                        <Text className="font-bold text-2xl text-neutral-100">Select Event DATE</Text>
                       </TouchableOpacity>
                        {showPicker && (
                            <DateTimePicker
                            testID="dateTimePicker"
                            mode="date"
                            value={date}
                            onChange={onChange}/>
                        )}
                    </View> */}

                        <View>
                        <Text className="text-sx text-neutral-500">Event Venue:</Text>
                        <TextInput 
                        style={styles.input}
                        placeholder="exact event venue"
                        value={venue}
                        onChangeText={(text)=> setVenue(text)}
                        />
                    </View>
                    
                    {schoolOptions.length > 0 &&
                    <View>
                        <Text>Choose school where event will be held</Text>
                        <RNPickerSelect
                        items={schoolOptions} 
                        onValueChange={(item) => setselectedSchool(item)}
                        value={selectedSchool}/>
                    </View>}
                    <TouchableOpacity onPress={
                        title.length > 6 &&
                        Description.length > 3 &&
                        imgUrl.length > 8
                        ? handleUpdateEvent : () =>{}} style={styles.submitBtn}>
                        <Text style={styles.btnText}>Update Event</Text>
                       {loading ===true && <ActivityIndicator size="large" color="white"/>}
                    </TouchableOpacity>

                </View>
                {/* CREATE EVENT DOCUUMENTATION*/}
                <View className="bg-white flex gap-4 rounded-md p-3 ">
                    {HowtoCreateEvent.map(item=>(
                    <View key={item.title}>
                        <Text className="font-bold">{item.title}</Text>
                        <Text className="text-neutral-700">{item.doc}</Text>

                    </View>
                 ))}
                

                </View>
            </ScrollView>
        </View>
    )


}
const styles=StyleSheet.create({
    main:{
        flex:1,
        // backgroundColor:themeColors.lightGreen,
        paddingTop:Platform.OS ==="ios" ? 27 : StatusBar.currentHeight,
        paddingHorizontal:12,
        gap:16,

        
    },
    // input:{
    //     borderWidth:1,
    //     borderColor:themeColors.darkGray,
    //     paddingHorizontal:16,
    //     paddingVertical:8,
    //     fontSize:16,
    //     borderRadius:50,
        
    // },
    input:{
        borderWidth:1,
        borderColor:themeColors.gray300,
        paddingHorizontal:16,
        paddingVertical:8,
        borderRadius:8,
        fontSize:16,
        
    },
    picker:{
        backgroundColor:themeColors.darkGray,
        borderRadius:8,
        paddingHorizontal:16,
        paddingVertical:8
     },
     submitBtn:{
        height:60,
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        gap:16,
        backgroundColor:"brown",
        borderRadius:16,
        flexDirection:"row",
       

     },
     btnText:{
        fontSize:16,
        color:"white",
        fontWeight:"bold"

     }
});