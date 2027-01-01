import LegalPage from "@/components/LegalPage";
export const metadata = { title: "Privacy Policy" };
export default function Page() {
  return <LegalPage title="Privacy Policy" titleAr="سياسة الخصوصية" updated="1 January 2027" sections={[
    { heading: "What we collect", body: "We collect only the information you provide through contact forms, email or WhatsApp — name, email, phone number and project details — to respond to enquiries and deliver services." },
    { heading: "How we use it", body: "Your information is used to reply to you, prepare quotes, deliver agreed work and send invoices. We do not sell personal data." },
    { heading: "Payments", body: "Payment card details are processed securely by our payment provider and are never stored by us." },
    { heading: "Your rights", body: "You may request access to, correction of, or deletion of your personal data at any time by emailing sbt.abbas123@gmail.com." },
  ]} />;
}
