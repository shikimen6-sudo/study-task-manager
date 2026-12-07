// Firebaseの基本機能
import { initializeApp } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

// Firebase Authentication
import {
    getAuth,
    onAuthStateChanged,
    signInAnonymously
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Cloud Firestore
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


// Firebaseの設定情報
const firebaseConfig = {
    apiKey: "AIzaSyABTZ9J9v2yMQXlXng188D8_bg4twxddlk",
    authDomain: "study-task-manager-97dbe.firebaseapp.com",
    projectId: "study-task-manager-97dbe",
    storageBucket: "study-task-manager-97dbe.firebasestorage.app",
    messagingSenderId: "545746661929",
    appId: "1:545746661929:web:ec41fd5642498676106238",
};


// Firebaseを初期化
const app = initializeApp(firebaseConfig);


// Authenticationを初期化
const auth = getAuth(app);


// Firestoreを初期化
const db = getFirestore(app);


// 他のファイルで使用できるようにする
export {
    auth,
    db,
    onAuthStateChanged,
    signInAnonymously,
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp,
    query,
    orderBy
};
