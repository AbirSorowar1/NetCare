import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider } from './config';

export const loginWithEmail = async (email, password) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
};

export const registerWithEmail = async (email, password, displayName) => {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(result.user, { displayName });
  await setDoc(doc(db, 'users', result.user.uid), {
    uid: result.user.uid,
    email,
    displayName,
    role: 'user',
    createdAt: serverTimestamp(),
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    bookings: 0,
    favorites: [],
  });
  return result.user;
};

export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  const userRef = doc(db, 'users', result.user.uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) {
    await setDoc(userRef, {
      uid: result.user.uid,
      email: result.user.email,
      displayName: result.user.displayName,
      role: 'user',
      createdAt: serverTimestamp(),
      avatar: result.user.photoURL,
      bookings: 0,
      favorites: [],
    });
  }
  return result.user;
};

export const logout = () => signOut(auth);

export const onAuthChange = (callback) => onAuthStateChanged(auth, callback);
