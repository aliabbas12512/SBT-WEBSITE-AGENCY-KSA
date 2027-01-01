import LegalPage from "@/components/LegalPage";
export const metadata = { title: "Terms of Service" };
export default function Page() {
  return <LegalPage title="Terms of Service" titleAr="شروط الخدمة" updated="1 January 2027" sections={[
    { heading: "Who we are", body: "SBT SERVICES LTD (company number 17621598, registered in England and Wales) provides website development, AI and software solutions, digital marketing, branding and online retail services to clients in the United Kingdom, Saudi Arabia and worldwide." },
    { heading: "Orders and scope", body: "By ordering a service you agree to the scope, price and timeline confirmed in writing before work begins. Any change to the agreed scope may change the price and timeline and will be confirmed with you first." },
    { heading: "Payment", body: "Payment is due as stated on the invoice. Work begins after the agreed deposit or payment confirmation. Invoices are payable within 14 days unless agreed otherwise in writing." },
    { heading: "Intellectual property", body: "Intellectual property in the final deliverables transfers to the client after full payment. SBT SERVICES LTD retains rights in its own tools, templates and pre-existing materials." },
    { heading: "Liability", body: "We are not liable for indirect or consequential losses. Nothing in these terms limits liability that cannot be limited by law." },
    { heading: "Governing law", body: "These terms are governed by the laws of England and Wales." },
  ]} />;
}
