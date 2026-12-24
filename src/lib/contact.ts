// Contact form rules, shared by the browser (src/components/ContactForm.astro)
// and the contact Worker (workers/contact), so both validate the same way.
// No dependencies and no DOM.

export const limits = { name: 100, email: 254, message: 5000 } as const;

// The honeypot: hidden from people, tempting to bots. Anything in it means spam.
export const honeypotField = "website";

export type ContactFields = { name: string; email: string; message: string };
export type FieldErrors = Partial<Record<keyof ContactFields, string>>;

// Control characters other than tab and newline never belong in a message;
// in the name and email they could also smuggle extra email headers.
const controlChars = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const lineBreaks = /[\r\n\u2028\u2029]+/g;

// One "@", no spaces, angle brackets, commas, or semicolons (which would let a
// value carry a second address), and a dotted domain.
const emailPattern = /^[^\s@<>,;"()\\]+@[^\s@<>,;"()\\]+\.[^\s@<>,;"()\\]{2,}$/;

export function clean(input: Partial<Record<keyof ContactFields, unknown>>): ContactFields {
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    name: text(input.name).replace(controlChars, "").replace(lineBreaks, " ").replace(/\s+/g, " ").trim(),
    email: text(input.email).replace(controlChars, "").replace(lineBreaks, "").trim(),
    message: text(input.message).replace(/\r\n?/g, "\n").replace(controlChars, "").trim(),
  };
}

export function validate(fields: ContactFields): FieldErrors {
  const errors: FieldErrors = {};
  if (!fields.name) errors.name = "Enter your name.";
  else if (fields.name.length > limits.name) errors.name = `Keep your name under ${limits.name} characters.`;

  if (!fields.email) errors.email = "Enter your email address.";
  else if (fields.email.length > limits.email || !emailPattern.test(fields.email))
    errors.email = "Enter a valid email address, like name@example.com.";

  if (!fields.message) errors.message = "Enter a message.";
  else if (fields.message.length > limits.message)
    errors.message = `Keep your message under ${limits.message.toLocaleString("en-US")} characters.`;
  return errors;
}
