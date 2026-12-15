// Configurazione del progetto Firebase "faniart"
const firebaseConfig = {
  apiKey: "AIzaSyCB7omB18yyiO2vfCmKHv90qWoo8o-4XE8",
  authDomain: "faniart-10370.firebaseapp.com",
  projectId: "faniart-10370",
  storageBucket: "faniart-10370.firebasestorage.app",
  messagingSenderId: "553308576492",
  appId: "1:553308576492:web:39336d92c9ff65a75063c9"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
