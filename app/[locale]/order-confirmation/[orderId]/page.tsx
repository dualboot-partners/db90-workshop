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
      originalSubtotal={order.originalSubtotal}
      productDiscountTotal={order.productDiscountTotal}
      couponDiscountTotal={order.couponDiscountTotal}
      couponCode={order.couponCode}
      createdAt={order.createdAt}
      successTitle={t("orderConfirmationTitle")}
      successMessage={t("orderConfirmationMessage")}
      orderIdLabel={t("orderIdLabel")}
      totalLabel={t("totalLabel")}
      dateLabel={t("dateLabel")}
      continueShoppingLabel={t("continueShopping")}
      orderSavingsMessageLabel={t("orderSavingsMessage")}
      orderSummaryLabels={{
        subtotalLabel: t("originalSubtotal"),
        productDiscountsLabel: t("productDiscounts"),
        couponDiscountLabel: t("couponDiscount"),
        couponDiscountWithCodeLabel: t("couponDiscountWithCode"),
        totalLabel: t("totalLabel"),
        totalSavingsLabel: t("totalSavings")
      }}
    />
  );
};

export default OrderConfirmationPage;
