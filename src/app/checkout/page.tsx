import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { PageHeading } from "@/components/ui/page-heading";

export const metadata: Metadata = { title: "Finalizar pedido" };

export default function CheckoutPage() {
  return (
    <div className="container-page page-section section-stack">
      <PageHeading eyebrow="Revisão do pedido" title="Finalize seu pedido" description="Revise suas escolhas e informe os dados para simular um pedido de retirada no balcão." />
      <CheckoutForm />
    </div>
  );
}
