// Marvel Nexus — connessione a Firebase (Auth + Firestore).
// L'SDK è importato solo in questo file: per aggiornarlo cambia la versione (11.0.2) negli import qui sotto.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  doc,
  setDoc,
  getDoc,
  onSnapshot,
  writeBatch,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

// Nota: la apiKey di Firebase non è un segreto (identifica solo il progetto).
// La protezione dei dati è data dalle regole in firestore.rules.
const firebaseConfig = {
  apiKey: "AIzaSyACsm4gIu-apCm9kHVQ3HUvuL18PKvkUeo",
  authDomain: "marvel-map-1e137.firebaseapp.com",
  projectId: "marvel-map-1e137",
  storageBucket: "marvel-map-1e137.firebasestorage.app",
  messagingSenderId: "643314421041",
  appId: "1:643314421041:web:1fa4e10a70593c1298b410"
};

const app = initializeApp(firebaseConfig);

// Cache locale persistente: l'app si apre e mostra i dati anche senza rete,
// e le modifiche fatte offline vengono inviate al ritorno della connessione.
let firestore;
try {
  firestore = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
  });
} catch (err) {
  console.warn("Cache offline non disponibile, uso la modalità standard:", err);
  firestore = initializeFirestore(app, {});
}

export const db = firestore;
export const auth = getAuth(app);
// Catalogo comune (opere, personaggi, collegamenti, eventi): lo modifica solo il proprietario.
export const mapDocRef = doc(db, "marvel_maps", "antonio_main");
// Lista degli amici autorizzati: { emails: [...] }.
export const accessDocRef = doc(db, "config", "access");
// Dati personali di ogni persona (visti, chiave TMDB): uno per account.
export const userDocRef = (uid) => doc(db, "marvel_users", uid);
// Codice utente Firebase (UID) del proprietario: deve coincidere con quello in firestore.rules.
// Si trova in Firebase console → Authentication → Users → User UID.
export const OWNER_UID = "Zv49aIeMHGO0ZEioQ8tYGQhVJcs2";

export { doc, setDoc, getDoc, onSnapshot, writeBatch, serverTimestamp, onAuthStateChanged };

const POPUP_FALLBACK_CODES = new Set([
  "auth/popup-blocked",
  "auth/operation-not-supported-in-this-environment",
  "auth/web-storage-unsupported"
]);

export async function login() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  try {
    await signInWithPopup(auth, provider);
  } catch (err) {
    // In alcune PWA installate (soprattutto iOS) il popup non è consentito: si passa al redirect.
    if (POPUP_FALLBACK_CODES.has(err?.code)) {
      await signInWithRedirect(auth, provider);
      return;
    }
    throw err;
  }
}

export function logout() {
  return signOut(auth);
}

// Completa un eventuale login avviato con redirect.
export const redirectResult = getRedirectResult(auth).catch((err) => {
  console.error("Errore login (redirect):", err);
  return { error: err };
});
