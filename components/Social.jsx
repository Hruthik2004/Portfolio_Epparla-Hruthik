import { Github, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';
import { person } from '@/lib/data';

export default function Social({ size = 20 }) {
  const items = [
    ['LinkedIn', person.linkedin, Linkedin, true],
    ['GitHub', person.github, Github, true],
    ['Email', person.mailto, Mail, false],
    ['Phone', person.tel, Phone, false],
    ['WhatsApp', person.whatsapp, MessageCircle, true],
  ];
  return (
    <ul className="social">
      {items.map(([label, href, Icon, ext]) => (
        <li key={label}>
          <a href={href} aria-label={label} title={label} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <Icon size={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}
