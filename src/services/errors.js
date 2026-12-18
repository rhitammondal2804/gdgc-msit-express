const MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists. Try logging in.',
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Wait a minute and try again.',
  'permission-denied': 'This account cannot read member records.',
  'not-admin': 'This account does not have station master access.',
};

export function fail(code) {
  const error = new Error(code);
  error.code = code;
  throw error;
}

export function friendlyError(error) {
  return MESSAGES[error?.code] ?? error?.message ?? 'Something went wrong. Try again.';
}
