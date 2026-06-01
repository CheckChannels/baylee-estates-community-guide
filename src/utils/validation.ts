export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isRequired(value: string): boolean {
  return value.trim().length > 0;
}

export function validateForm(
  fields: Record<string, { value: string; required?: boolean; email?: boolean }>
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const [key, config] of Object.entries(fields)) {
    if (config.required && !isRequired(config.value)) {
      errors[key] = "This field is required.";
    } else if (config.email && config.value && !isValidEmail(config.value)) {
      errors[key] = "Please enter a valid email address.";
    }
  }
  return errors;
}
