import LegalPage from "@/components/LegalPage";
export const metadata = { title: "Refund Policy" };
export default function Page() {
  return <LegalPage title="Refund Policy" titleAr="سياسة الاسترداد" updated="1 January 2027" sections={[
    { heading: "Undelivered work", body: "If we cannot start or deliver the agreed service, payments for undelivered work will be refunded to the original payment method." },
    { heading: "Completed work", body: "Completed and delivered work is non-refundable. Digital products and subscriptions follow the terms shown at purchase." },
    { heading: "How to request", body: "Email sbt.abbas123@gmail.com with your invoice number and the reason for the request. Approved refunds are processed within 14 working days." },
  ]} />;
}
