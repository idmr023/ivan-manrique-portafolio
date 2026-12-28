// Reemplazo de firebase/app, firebase/auth y firebase/firestore en el build de la demo (alias en vite.config.js).
// La demo nunca llama a Firebase (FIREBASE_ACTIVO es false): esto solo evita empaquetar el SDK (~500 kB) en un
// build que se versiona dentro del portafolio. Si algo llegara a llamarlo, falla con un mensaje claro.
const noDisponible = (nombre) => () => { throw new Error(`Firebase no existe en la demo (${nombre})`) }

export const initializeApp = noDisponible('initializeApp')
export const getAuth = noDisponible('getAuth')
export const initializeFirestore = noDisponible('initializeFirestore')
export const persistentLocalCache = noDisponible('persistentLocalCache')
export const persistentMultipleTabManager = noDisponible('persistentMultipleTabManager')
export const collection = noDisponible('collection')
export const addDoc = noDisponible('addDoc')
export const getDocs = noDisponible('getDocs')
export const getDoc = noDisponible('getDoc')
export const query = noDisponible('query')
export const where = noDisponible('where')
export const orderBy = noDisponible('orderBy')
export const limit = noDisponible('limit')
export const serverTimestamp = noDisponible('serverTimestamp')
export const doc = noDisponible('doc')
export const updateDoc = noDisponible('updateDoc')
export const setDoc = noDisponible('setDoc')
