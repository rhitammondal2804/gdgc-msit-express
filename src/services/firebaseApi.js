import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  getDocs,
  collection,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from '../firebase.js';
import { fail } from './errors.js';

function toMember(snap) {
  const data = snap.data();
  return { id: snap.id, ...data, createdAt: data.createdAt?.toDate() ?? null };
}

export function onAuthChange(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function register({ email, password, ...profile }) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, 'members', user.uid), {
    ...profile,
    email,
    createdAt: serverTimestamp(),
  });
  return user;
}

export async function login(email, password) {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
}

export async function checkAdmin(uid) {
  const snap = await getDoc(doc(db, 'admins', uid));
  return snap.exists();
}

export async function adminLogin(email, password) {
  const user = await login(email, password);
  if (!(await checkAdmin(user.uid))) {
    await signOut(auth);
    fail('not-admin');
  }
  return user;
}

export function logout() {
  return signOut(auth);
}

export async function getMember(uid) {
  const snap = await getDoc(doc(db, 'members', uid));
  return snap.exists() ? toMember(snap) : null;
}

export async function listMembers() {
  const snap = await getDocs(query(collection(db, 'members'), orderBy('createdAt', 'desc')));
  return snap.docs.map(toMember);
}
