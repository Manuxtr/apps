// Import the functions you need from the SDKs you need
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCB47lQEfIJ8Ri11EKftVnDQqtWrLiZZbI",
  authDomain: "unipeers-9b74a.firebaseapp.com",
  projectId: "unipeers-9b74a",
  storageBucket: "unipeers-9b74a.firebasestorage.app",
  messagingSenderId: "892201360969",
  appId: "1:892201360969:web:04b670a7daf129d6b2e998"
};

// Initialize Firebase
const app = getApps.length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = initializeAuth(app,{
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export { auth, db };
