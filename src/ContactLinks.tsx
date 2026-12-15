import { Mail, Phone } from 'lucide-react';

export function PhoneLink() {
  return (
    <a href="tel:+17036587007">
      <Phone size={18} />
      703-658-7007
    </a>
  );
}

export function EmailLink() {
  return (
    <a href="mailto:maryann@premiertitleus.com">
      <Mail size={19} />
      maryann@premiertitleus.com
    </a>
  );
}
