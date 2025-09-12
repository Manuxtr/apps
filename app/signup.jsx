import { Link,useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState  } from "react";
import { ActivityIndicator, Alert, Image, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View ,Platform} from "react-native";
import { auth ,db} from "../config/firebase.config";
import { themeColors } from "../utils/theme.utils";
import { SafeAreaView } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { KeyboardAvoidingView } from "react-native";
import { ScrollView } from "react-native";
import { addDoc,collection } from "firebase/firestore";


export default function Signup () {
    const [email,setEmail] = useState(""); 
    const [password,setPassword] = useState(""); 
    const [passwordConfirmation,setPasswordConfirmation] = useState(""); 
    const [firstname,setFirstname] = useState(""); 
    const [lastname,setLastname] = useState(""); 
    const [isLoading,setIsLoading] = useState(false);

    const router = useRouter();

    const handleSignUp = async () => {
        setIsLoading(true);

        try {
            const currentUser = await createUserWithEmailAndPassword(auth,email,password);
          
            // create new user records on firestore
            const doc = await addDoc(collection(db,"user"),{
                email:email,
                uid:currentUser.user.uid,
                firstname:firstname,
                lastname:lastname,
                createdAt:new Date().getTime()
            });

            if(doc.id){
                Alert.alert(
                "Message",
                "You account was created",
                [{ text: "Okay" },{text: "Go to Home",onPress: () => router.replace("/(tabs)")}]
            );
             }
            setIsLoading(false);
        } catch (error) {
            Alert.alert(
                "Message",
                "An error was encountered. Try again",
                [{ text: "Dismiss" }]
            );
            setIsLoading(false);
            console.log("Error",error);
        }
    }

    return (
        <KeyboardAvoidingView 
            style={styles.wrapper1} 
            behavior="padding"
            keyboardVerticalOffset={Platform.select({
            ios: 0,
            android: -StatusBar.currentHeight,
            })}>
            <ScrollView contentContainerStyle={styles.ScrollViewContainer}
                showsVerticalScrollIndicator={false}>
          
                <View style={styles.wrapper1}>
                    {/* <StatusBar translucent={false} barStyle="light-content"/> */}
                    {/* header group */}
                    <View style={styles.header}>
                        <Text style={styles.brandName}>Unipeers</Text>
                        <Text style={styles.brandDesc}>Where friends meets friends</Text>
                    </View>

                    {/* body group */}
                    <View style={styles.body}>
                        <Text style={styles.bodyText}>Create account</Text>

                        {/* create account with google */}
                        <TouchableOpacity style={styles.signInBtn}>
                            <Image
                            style={{
                                width: 36,
                                height: 36,
                            }}
                            source={require("../assets/images/google.jpg")}/>
                            <Text style={styles.signInText}>Google</Text>
                        </TouchableOpacity>

                        {/* OR */}
                        <View style={styles.orSec}>
                            <View style={styles.line}></View>
                            <Text style={styles.orText}>OR</Text>
                            <View style={styles.line}></View>
                        </View>

                        {/* create account with email and password */}
                        <View style={styles.emailSec}>
                            <TextInput
                            keyboardType="email-address"
                            style={styles.input}
                            placeholder="eg. johndoe@example.com"
                            value={email}
                            onChangeText={(text) => setEmail(text)}/>
                            
                            <TextInput
                            secureTextEntry={true}
                            keyboardType="default"
                            style={styles.input}
                            placeholder="create password"
                            value={password}
                            onChangeText={(text) => setPassword(text)}/>
                            
                            {password.length >= 8 &&
                            <TextInput
                            secureTextEntry={true}
                            keyboardType="default"
                            style={styles.input}
                            placeholder="confirm password"
                            value={passwordConfirmation}
                            onChangeText={(text) => setPasswordConfirmation(text)}/>}

                            <TextInput
                            keyboardType="default"
                            style={styles.input}
                            placeholder="firstname"
                            value={firstname}
                            onChangeText={(text) => setFirstname(text)}/>

                            <TextInput
                            keyboardType="default"
                            style={styles.input}
                            placeholder="lastname"
                            value={lastname}
                            onChangeText={(text) => setLastname(text)}/>
                            

                            {password.length >= 8 && password == passwordConfirmation &&
                            <TouchableOpacity onPress={handleSignUp} style={styles.signInBtn}>
                                {isLoading ? <ActivityIndicator size="large" color="white"/> :
                                <Text style={styles.signInText}>Create Account</Text>}
                            </TouchableOpacity>}
                        </View>

                        {/* already have an account? */}
                        <View style={styles.already}>
                            <Text style={styles.alreadyText}>Already have an account?</Text>
                            <Link href="/signin" style={styles.alreadyLink}>
                                <Text>Go to sign in</Text>
                            </Link>
                        </View>
                    </View>

                    {/* bottom group */}
                    <View style={styles.footer}>
                        <Link href="/about" style={styles.footerLink}>
                            <Text>About Unipeers</Text>
                        </Link>
                        <Link href="(tabs)" style={styles.footerLink}>
                            <Text>Home</Text>
                        </Link>
                    </View>
                </View>
       
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
   wrapper1: {
    flex: 1,
    display: "flex",
    justifyContent: "space-between",
    backgroundColor: themeColors.gray100,
    paddingTop: StatusBar.currentHeight,
    paddingBottom: 40
   }, 
   header: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8
   },
   brandName: {
    fontSize: 46,
    fontWeight: "bold",
    color: themeColors.gray300
   },
   brandDesc: {
    fontWeight: "bold",
    color: themeColors.gray300,
    textAlign: "center"
   },
   body: {
    display: "flex",
    gap: 18,
    paddingHorizontal: 20,
   },
   bodyText: {
    color: themeColors.gray300,
    fontSize: 18
   },
   already: {
    display: "flex",
    flexDirection: "row",
    gap: 4,
    justifyContent:"center"
   },
   alreadyText: {
    color: themeColors.gray300,
    
   },
   alreadyLink: {
    color: themeColors.gray300,
    fontWeight: "bold"
   },
   signInBtn: {
    height: 56,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    backgroundColor: themeColors.darkGray,
    borderRadius: 4
   },
   signInText: {
    color: "white",
    fontSize: 22,
    

   },
   footer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly"
   },
   footerLink: {
    color: themeColors.gray300,
    fontSize: 12
   },
   orSec: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center"
   },
   orText: {
    fontSize: 16,
    color: themeColors.gray300
   },
   line: {
    width: "30%",
    borderTopWidth: 1,
    borderTopColor: themeColors.darkGray
   },
   emailSec: {
    gap: 8
   },
   input: {
    borderWidth: 1,
    borderColor: themeColors.gray300,
    borderRadius: 4,
    fontSize: 16,
    paddingHorizontal: 6
   },
   wrapper: {
        flex: 1,
        backgroundColor:"red",
        paddingTop: StatusBar.currentHeight,
    },
    ScrollViewContainer: {
        flexGrow: 1,
        justifyContent: "space-between",
        marginBottom: 40,
    },
    kybview:{

    },
});