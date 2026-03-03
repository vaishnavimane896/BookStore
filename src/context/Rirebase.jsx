// import { createContext, useContext } from "react";
// import {initializeApp} from 'firebase/app'
// import{getAuth,createUserWithEmailAndPassword}

// const FirebaseContext = createContext(null);

// const firebaseConfig = {
//   apiKey: "AIzaSyB68ucSA40aO6EtoIm6I2eQlYcsfT68jLs",
//   authDomain: "bookify-fea27.firebaseapp.com",
//   projectId: "bookify-fea27",
//   storageBucket: "bookify-fea27.firebasestorage.app",
//   messagingSenderId: "144409402324",
//   appId: "1:144409402324:web:85a982b7907e4e5e331441",
//   measurementId: "G-V4XW8YCS7L"
// };



//  export const useFirebase = ()=>useContext(FirebaseContext);

// const FirebaseApp = initializeApp(firebaseConfig)
// const firebaseAuth = getAuth(FirebaseApp);



//  export const FirebaseProvider =(props) =>{

// const signupUserWithEmailAndPassword =(email,password ) =>createUserWithEmailAndPassword(firebaseAuth,email,password)


//     return <FirebaseContext.Provider value={{signupUserWithEmailAndPassword}}>
//         {props.children}
//     </FirebaseContext.Provider>
//  }
import { createContext, useContext ,useState,useEffect} from "react";
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider ,signInWithPopup,onAuthStateChanged} from "firebase/auth";
import {getFirestore} from "firebase/firestore"
const FirebaseContext = createContext(null);

const firebaseConfig = {
  apiKey: "AIzaSyB68ucSA40aO6EtoIm6I2eQlYcsfT68jLs",
  authDomain: "bookify-fea27.firebaseapp.com",
  projectId: "bookify-fea27",
  storageBucket: "bookify-fea27.firebasestorage.app",
  messagingSenderId: "144409402324",
  appId: "1:144409402324:web:85a982b7907e4e5e331441",
};

export const useFirebase = () => useContext(FirebaseContext);

const firebaseApp = initializeApp(firebaseConfig);
const firebaseAuth = getAuth(firebaseApp);
const firestore = getFirestore(firebaseApp)

const googleprovider = new GoogleAuthProvider();


export const FirebaseProvider = ({ children }) => {

 const [user,setUser] = useState(null)

    useEffect(()=>{
      onAuthStateChanged(firebaseAuth,(user) =>{
        if(user) setUser(user);
        else setUser(null)
      })
    });



  const signupUserWithEmailAndPassword = (email, password) => {
    return createUserWithEmailAndPassword(firebaseAuth, email, password);
  };


  const signInUserWithEmailAndPassword = (email, password) => {
  return signInWithEmailAndPassword(firebaseAuth, email, password);
};

 const signinWithGoogle=() =>signInWithPopup(firebaseAuth,googleprovider)
 const handleCreateNewListing =(name,isbn,price,cover) =>{

 }


 const isLoggedIn = user ? true : false;


  return (
    <FirebaseContext.Provider value={{signinWithGoogle, signupUserWithEmailAndPassword ,signInUserWithEmailAndPassword,isLoggedIn , handleCreateNewListing}}>
      {children}
    </FirebaseContext.Provider>
  );
};