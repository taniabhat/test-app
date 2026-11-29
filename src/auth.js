export function validatePassword(password) {
  if (password.length < 8 || password.length > 64) return false;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  return hasUpper && hasLower; // Missing special char check
}
