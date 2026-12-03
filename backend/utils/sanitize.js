import validator from 'validator';

/**
 * Normalize and sanitize plain text input by trimming and stripping control characters.
 */
export const sanitizeText = (value) => {
  if (typeof value !== 'string') return '';
  return validator.stripLow(value.trim(), true);
};

/**
 * Validate contact submission payload and return sanitized data or field errors.
 */
export const validateContactPayload = (body = {}) => {
  const name = sanitizeText(body.name);
  const email = sanitizeText(body.email).toLowerCase();
  const subject = sanitizeText(body.subject);
  const message = sanitizeText(body.message);

  const errors = [];

  if (!name || name.length < 2 || name.length > 100) {
    errors.push({ field: 'name', message: 'Name must be between 2 and 100 characters.' });
  }

  if (!email || !validator.isEmail(email) || email.length > 150) {
    errors.push({ field: 'email', message: 'Please enter a valid email address.' });
  }

  if (!subject || subject.length < 3 || subject.length > 160) {
    errors.push({ field: 'subject', message: 'Subject must be between 3 and 160 characters.' });
  }

  if (!message || message.length < 10 || message.length > 3000) {
    errors.push({ field: 'message', message: 'Message must be between 10 and 3000 characters.' });
  }

  return {
    isValid: errors.length === 0,
    errors,
    data: { name, email, subject, message },
  };
};
