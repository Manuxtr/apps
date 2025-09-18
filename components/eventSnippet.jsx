import { AuthContext } from "../config/context";
import { db } from "../config/firebase";
import { Span } from "@/styled/custom-styled-component";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useFonts } from "expo-font";
import { Link } from "expo-router";
import { addDoc, collection, getDocs, query, where ,onSnapshot,getDoc, doc} from "firebase/firestore";
import { useContext, useState } from "react";
import { Dimensions, Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Modal } from "react-native";
import { TextInput } from "react-native";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";





// calculate screen width
const screenWidth = Dimensions.get("window").width;

export  function EventSnippet({data,id}){
  const [expandText,setExpandText]=useState(false);
  const {currentUser} = useContext(AuthContext)
  const [saves,setSaves]=useState([]);
  const [likes,setLikes]=useState([]);
  const [comments,setComments]=useState([]); 
  const [typeComment,setTypedComment] = useState("");
  const [modalVisible,setModalVisible] = useState(false)
  console.log(currentUser.uid)

  const [fontsLoaded]=useFonts({
    "Raleway-Bold":require("../assets/fonts/Raleway-Bold.ttf"),
    "Raleway-Regular":require("../assets/fonts/Raleway-Regular.ttf")
  });

  if (!fontsLoaded) {
    return null

  };
const q = query(collection(db,"saved"),where("saved","==",id));
onSnapshot(q,(onSnap) => {
  const compiledData = [];
  onSnap.docs.forEach(doc => compiledData.push(doc.data()))
  // get saved by only
  const re = compiledData.map(item => item.savedBy)
  setSaves(re)
})
 
// get likes for this event
const q2 = query(collection(db,"likes"),where("eventId","==",id));
onSnapshot(q2,(onSnap) => {
  const compiledData = []
  onSnap.docs.forEach(doc => compiledData.push(doc.data()));
  // get only savedBy
  const re = compiledData.map(item => item.likedBy)
  setLikes(re);
})

// get comments

const q3 = query(collection(db,"comments"),where("eventId","==",id))
onSnapshot(q3,(onSnap) => {
  const compiledData = [];
  onSnap.docs.forEach(doc => compiledData.push({
    id:doc.id,
    data:doc.data()
  }));
  setComments(compiledData)
})

  const handleSaveEvent = async () => {
    try {
      await addDoc(collection(db,"saved"),{
        savedBy:currentUser.uid,
        eventId:id,
        eventImage:data.imgUrl,
        createddAt:new Date().getTime()
      })

    } catch (error) {
      console.log("error message",error)
    }

  }
// handle post liking
  const handleLikePost = async () => {
    try {
      await addDoc(collection(db,"likes"),{
        LikedBy:currentUser.uid,
        eventId:id,
        createddAt:new Date().getTime()
      })
    } catch (error) {
      console.log("error message",error)
      
    }
  }

  // handle post comments
  const handlePostComment =  async () => {
    try {
      await addDoc(collection(db,"comments"),{
        author:currentUser.uid,
        eventId:id,
        text:typeComment,
        createddAt:new Date().getTime()
      })
    } catch (error) {
      console.log("Error message",error)
    }
  }

  // get name of comment author
  async function handleGetAuthor(uid) {
    const onSnap = await getDoc(doc(db,"users",uid))
    if(onSnap .exists()){
      let data = onSnap.data()
      let fullname = data.firstname + " " + data.lastname;
      return fullname
    }else{
      return ""
    }
    
  }


  return(
    <View className="flex gap-y-2">
       <Image
       style={{
        width:screenWidth,
        height:400,
        resizeMode:"cover"
       }}
       source={{uri:data.imgUrl}}
       alt="event photo"
       />
       {/* interactions */}
       <View className="flex flex-row justify-between items-center px-3">
         {/* LEFT */}
          <View className="flex flex-row gap-x-3">
            <TouchableOpacity
              onPress={!likes.includes(currentUser.uid)? handleLikePost : null}
            className="flex flex-row items-center gap-x-1">
              <Ionicons name="heart" size={24} color={likes.includes(currentUser.uid) ? "brown" : "black"}/>
              <Span className="font-bold text-xs">{likes.length}</Span>
            </TouchableOpacity>
            
            <View className="flex flex-row items-center gap-x-1">
              <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Ionicons name="chatbubble" size={24} color="black"/>
              <Span className="font-bold text-xs">{comments.length}</Span>
              </TouchableOpacity>
            </View>

            <View className="flex flex-row items-center gap-x-1">
            <TouchableOpacity onPress={!saves.includes(currentUser.uid)?handleSaveEvent : null}>
                <MaterialIcons name="bookmark" size={24} color={likes.includes(currentUser.uid) ? "green" : "black"}/>
            </TouchableOpacity>
              <Span className="font-bold text-xs">{saves.length}</Span>
            </View>
          </View>

             {/* RIGHT OF INTERACTION */}
          <View className="flex flex-row items-center gap-x-3">
            <Span>{data.fee == 0  ? "Free" : "#" + new Intl.NumberFormat().format(data.fee) }</Span>
            <Link href={`/event-details/[${data.id}]`}>
                <Feather name="arrow-up-right" size={24} color="black"/>
            </Link>
          </View>
       </View>

       {/* event post section */}
       <Pressable onPress={() => setExpandText(!expandText)} className="px-3">
        {expandText 
        ?
        <Text style={styles.text}>{data.desc}</Text>
        :
        <Text style={styles.text}>{data.desc.slice(0,80)}...</Text>

        
      }
       </Pressable>

               <Modal
        animationType="slide"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
          <View style={{ 
            flex: 1,
            display: "flex",
            justifyContent: "space-between",
            gap: 24,
            paddingHorizontal: 16,
            paddingBottom: 24,
            paddingTop: 12
          }}>
            <View>
              <View className="flex flex-row justify-end">
                <Pressable onPress={() => setModalVisible(false)} className="bg-neutral-200 p-1 rounded-md">
                  <Text className="font-bold text-sm">Close</Text>
                </Pressable>
              </View>

              <View className="flex flex-col gap-y-3">
                {comments.map(item => (
                  <View key={item.id}>
                    <View>
                      <Text>{handleGetAuthor(item.data.author)}</Text>
                    </View>
                    <Text>{item.data.text}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View className="flex flex-row justify-between items-start gap-x-3">
              <TextInput
              value={typeComment}
              onChangeText={(text) => setTypedComment(text)}
              placeholder="type a comment"
              style={{ padding: 8}}/>
              
              {typeComment.length > 0 &&
              <TouchableOpacity onPress={handlePostComment}>
                <FontAwesome5 name="arrow-circle-up" size={24} color="black" />
              </TouchableOpacity>}
            </View>
          </View>
        </Modal>

    </View>
    
        
   
  )


}

const styles = StyleSheet.create({
  text:{
    fontSize:14,
    fontFamily:"Raleway-Regular",
    fontWeight:"bold"

  },


});