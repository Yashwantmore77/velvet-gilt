import { Metadata } from 'next';
import LoginClient from './LoginClient';

export const metadata: Metadata = {
  title: "Sign In | Velvet & Gilt",
  description: "Access your bespoke concierge and curated gift history.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginClient />;
}
