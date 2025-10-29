// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Configuração do seu projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBGRVwIBj5HCJEHwSJUu4rKjK08FDb-dWU",
  authDomain: "atividade10-14b66.firebaseapp.com",
  projectId: "atividade10-14b66",
  storageBucket: "atividade10-14b66.firebasestorage.app",
  messagingSenderId: "472983801370",
  appId: "1:472983801370:web:7279683505cf344607cba3"
};

// Inicializa o app Firebase
const app = initializeApp(firebaseConfig);

// Exporta o módulo de autenticação
export const auth = getAuth(app);
