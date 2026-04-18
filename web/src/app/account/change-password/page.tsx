import { Metadata } from 'next';
import ChangePasswordClient from './ChangePasswordClient';

export const metadata: Metadata = {
  title: "Update Security | Velvet & Gilt",
  description: "Securely update your account password to protect your curated hampers.",
  robots: { index: false, follow: false },
};

export default function ChangePasswordPage() {
  return <ChangePasswordClient />;
}
