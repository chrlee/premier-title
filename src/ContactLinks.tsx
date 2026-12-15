import { Mail, Phone } from 'lucide-react';
import { track } from './analytics';

export const phone = '703-658-7007';
export const telephone = '+1' + phone.replaceAll('-', '');
export const email = 'maryann@premiertitleus.com';

export function PhoneLink({ inline = false }: { inline?: boolean }) {
  return (
    <a href={`tel:${telephone}`} onClick={() => track('phone_click')}>
      {!inline && <Phone size={18} />}
      {phone}
    </a>
  );
}

export function EmailLink({ inline = false }: { inline?: boolean }) {
  return (
    <a href={`mailto:${email}`} onClick={() => track('email_click')}>
      {!inline && <Mail size={19} />}
      {inline ? 'email' : email}
    </a>
  );
}
