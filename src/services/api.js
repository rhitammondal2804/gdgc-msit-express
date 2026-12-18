import { isFirebaseConfigured } from '../firebase.js';
import * as firebaseApi from './firebaseApi.js';
import * as demoApi from './demoApi.js';

// Every component talks to `api`, never to Firebase directly.
// With Firebase keys set it uses the real database; otherwise it falls back to demo mode.
export const api = isFirebaseConfigured ? firebaseApi : demoApi;

export const isDemo = !isFirebaseConfigured;
