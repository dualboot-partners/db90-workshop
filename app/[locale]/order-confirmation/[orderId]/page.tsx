import OrderConfirmationContent from "@/app/[locale]/order-confirmation/[orderId]/_components/OrderConfirmationContent";
import { getOrderById } from "@/services/orderService";
import { initTranslations } from "@/utils/i18n";
import { notFound } from "next/navigation";

interface OrderConfirmationPageProps {
  params: Promise<{ locale: string; orderId: string }>;
}

const OrderConfirmationPage = async (
  props: OrderConfirmationPageProps
): Promise<React.ReactElement> => {
  const { locale, orderId } = await props.params;
  const { t } = await initTranslations(locale);
  const order = await getOrderById(orderId);

  if (!order) {
    notFound();
  }

  return (
    <OrderConfirmationContent
      orderId={order.id}
      totalPrice={order.totalPrice}
      originalTotal={order.originalTotal}
      discountAmount={order.discountAmount}
      couponCode={order.couponCode}
      createdAt={order.createdAt}
      successTitle={t("orderConfirmationTitle")}
      successMessage={t("orderConfirmationMessage")}
      orderIdLabel={t("orderIdLabel")}
      totalLabel={t("totalLabel")}
      originalTotalLabel={t("originalTotalLabel")}
      youSavedLabel={t("youSaved")}
      couponUsedLabel={t("couponUsed")}
      dateLabel={t("dateLabel")}
      continueShoppingLabel={t("continueShopping")}
    />
  );
};

export default OrderConfirmationPage;
