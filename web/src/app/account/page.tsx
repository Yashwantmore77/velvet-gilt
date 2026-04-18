import { Metadata } from 'next';
import AccountClient from './AccountClient';

export const metadata: Metadata = {
  title: "My Account | Velvet & Gilt",
  description: "View your order history, track deliveries, and manage your luxury gift preferences.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountClient />;
}
