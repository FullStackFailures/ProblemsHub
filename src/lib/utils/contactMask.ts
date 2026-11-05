export function maskContact(contact: string, type: string): string {
  if (type === 'email') {
    const [local, domain] = contact.split('@');
    if (!domain) return contact;
    const maskedLocal =
      local.length <= 2
        ? local[0] + '***'
        : local.substring(0, 2) + '***' + local.slice(-1);
    return `${maskedLocal}@${domain}`;
  }

  if (type === 'phone') {
    const cleaned = contact.replace(/\D/g, '');
    if (cleaned.length < 6) return contact;
    const start = contact.includes('+') ? '+' + cleaned.substring(0, 2) : cleaned.substring(0, 2);
    const end = cleaned.slice(-3);
    return `${start}-XXXXX${end}`;
  }

  if (type === 'instagram') {
    const handle = contact.startsWith('@') ? contact : '@' + contact;
    if (handle.length <= 4) return handle;
    return handle.substring(0, 3) + '***' + handle.slice(-2);
  }

  return contact;
}
