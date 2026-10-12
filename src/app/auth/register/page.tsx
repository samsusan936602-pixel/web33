import LocalAccountForm from "@/components/LocalAccountForm";
export const metadata = { title: "Create Account", robots: { index: false, follow: true } };
export default function RegisterPage() { return <LocalAccountForm register />; }
