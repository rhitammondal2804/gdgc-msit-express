// Demo mode: used only when no Firebase keys are set (for example, a quick preview).
// Data is kept in this browser's localStorage, so it is not a shared database.
import { fail } from './errors.js';

const KEY = 'gdgc-demo-db';
const ADMIN = { uid: 'demo-admin', email: 'admin@gdgc.demo', password: 'stationmaster' };
const listeners = new Set();
let memory = { users: {}, session: null };

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? memory;
  } catch {
    return memory;
  }
}

function save(data) {
  memory = data;
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage blocked: keep the data in memory for this visit.
  }
}

async function hash(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function currentUser(data) {
  if (!data.session) return null;
  return { uid: data.session, email: data.users[data.session]?.email ?? ADMIN.email };
}

function emit() {
  const user = currentUser(load());
  listeners.forEach((callback) => callback(user));
}

function toMember(id, { passwordHash, createdAt, ...rest }) {
  return { id, ...rest, createdAt: new Date(createdAt) };
}

export function onAuthChange(callback) {
  listeners.add(callback);
  callback(currentUser(load()));
  return () => listeners.delete(callback);
}

export async function register({ email, password, ...profile }) {
  const data = load();
  if (password.length < 6) fail('auth/weak-password');
  const taken = email === ADMIN.email || Object.values(data.users).some((u) => u.email === email);
  if (taken) fail('auth/email-already-in-use');

  const uid = crypto.randomUUID();
  data.users[uid] = {
    ...profile,
    email,
    passwordHash: await hash(password),
    createdAt: new Date().toISOString(),
  };
  data.session = uid;
  save(data);
  emit();
  return { uid, email };
}

export async function login(email, password) {
  const data = load();
  const passwordHash = await hash(password);
  const match = Object.entries(data.users).find(
    ([, u]) => u.email === email && u.passwordHash === passwordHash
  );
  const isDemoAdmin = email === ADMIN.email && password === ADMIN.password;
  const uid = isDemoAdmin ? ADMIN.uid : match?.[0];
  if (!uid) fail('auth/invalid-credential');

  data.session = uid;
  save(data);
  emit();
  return currentUser(data);
}

export async function checkAdmin(uid) {
  return uid === ADMIN.uid;
}

export async function adminLogin(email, password) {
  const user = await login(email, password);
  if (!(await checkAdmin(user.uid))) {
    await logout();
    fail('not-admin');
  }
  return user;
}

export async function logout() {
  const data = load();
  data.session = null;
  save(data);
  emit();
}

export async function getMember(uid) {
  const user = load().users[uid];
  return user ? toMember(uid, user) : null;
}

export async function listMembers() {
  return Object.entries(load().users)
    .map(([id, user]) => toMember(id, user))
    .sort((a, b) => b.createdAt - a.createdAt);
}

export const demoAdmin = { email: ADMIN.email, password: ADMIN.password };
