import {getApp, initializeApp} from "firebase/app";
import {getFirestore} from "firebase/firestore";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDi_cSVBj_PL0WhsHPI6iZz5-K__Jjj8sE",
  authDomain: "user-admin-45a76.firebaseapp.com",
  projectId: "user-admin-45a76",
  storageBucket: "user-admin-45a76.firebasestorage.app",
  messagingSenderId: "151046525008",
  appId: "1:151046525008:web:7e280c7443079bf40a4155"
};

let app;
try {
  app = initializeApp(firebaseConfig);
} catch (error) {
  app = getApp();
}


export const db = getFirestore(app);
export const auth = getAuth(app);