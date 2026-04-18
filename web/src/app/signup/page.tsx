import { Metadata } from 'next';
import SignupClient from './SignupClient';

export const metadata: Metadata = {
  title: "Join Velvet & Gilt | Exclusive Concierge",
  description: "Create an account to track your orders, save addresses, and earn points on premium hampers.",
  robots: { index: false, follow: false },
};

export default function SignupPage() {
  return <SignupClient />;
}
