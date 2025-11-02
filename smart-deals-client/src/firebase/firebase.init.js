// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAB_AHQH_o0IobFZahUWYRUXkBzT-56Kdo",
  authDomain: "smart-deals-20217.firebaseapp.com",
  projectId: "smart-deals-20217",
  storageBucket: "smart-deals-20217.firebasestorage.app",
  messagingSenderId: "524659218955",
  appId: "1:524659218955:web:e407082411995e66be050e",
};

// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_APIKEY,
//   authDomain: import.meta.env.VITE_AUTHDOMAIN
//   projectId: import.meta.env.VITE_PROJECTID
//   storageBucket: import.meta.env.VITE_STORAGEBUCKET
//   messagingSenderId: import.meta.env.VITE_MESSAGINGSENDERID
//   appId: import.meta.env.APPID
// };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
