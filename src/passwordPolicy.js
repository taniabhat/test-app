// PRD: User Password Policy Specification
export function validatePassword(password) {
  if (password.length < 8 || password.length > 64) return false;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);
  return hasUpper && hasLower && hasSpecial;
}

export function checkPasswordPolicy(password) {
  return validatePassword(password);
}
