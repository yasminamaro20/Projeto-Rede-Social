// =====================================================
//  🔥 CONFIGURAÇÃO DO FIREBASE
//  Substitua os valores abaixo com os do seu projeto
//  Firebase Console → Project Settings → Your Apps
// =====================================================

const firebaseConfig = {
  apiKey: "AIzaSyCazdi4jQ14C5TIRmng3ce3B12qXo8ZZd8",
  authDomain: "nexus-socia.firebaseapp.com",
  projectId: "nexus-socia",
  storageBucket: "nexus-socia.firebasestorage.app",
  messagingSenderId: "644201719428",
  appId: "1:644201719428:web:a39c2afd7e6591756584d1",
  measurementId: "G-PBDBGYLBC9"
};
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db   = firebase.firestore();

// =====================================================
//  ESTRUTURA DO FIRESTORE
// =====================================================
//
//  users/{uid}
//    displayName : string
//    bio         : string
//    createdAt   : timestamp
//
//  posts/{postId}
//    uid         : string
//    authorName  : string
//    content     : string
//    createdAt   : timestamp
//    likesCount  : number
//    likes       : array<uid>
//    commentsCount: number
//
//  posts/{postId}/comments/{commentId}
//    uid         : string
//    authorName  : string
//    content     : string
//    createdAt   : timestamp
//
// =====================================================
