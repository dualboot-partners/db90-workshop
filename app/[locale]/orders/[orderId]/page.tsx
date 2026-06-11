import OrderConfirmationContent from "@/app/[locale]/order-confirmation/[orderId]/_components/OrderConfirmationContent";
import { getOrderDetail } from "@/services/orderService";
import { initTranslations } from "@/utils/i18n";
import { orderDetailToSummary } from "@/utils/orderSummary";
import { notFound } from "next/navigation";

interface OrderDetailPageProps {
  params: Promise<{ locale: string; orderId: string }>;
}

const OrderDetailPage = async (
  props: OrderDetailPageProps
): Promise<React.ReactElement> => {
  const { locale, orderId } = await props.params;
  const { t } = await initTranslations(locale);
  const order = await getOrderDetail(orderId);

  if (!order) {
    notFound();
  }

  return (
    <OrderConfirmationContent
      orderId={order.id}
      createdAt={order.createdAt}
      summary={orderDetailToSummary(order)}
      variant="detail"
      orderDetailTitle={t("orderDetailTitle")}
      orderIdLabel={t("orderIdLabel")}
      dateLabel={t("dateLabel")}
      continueShoppingLabel={t("continueShopping")}
    />
  );
};

export default OrderDetailPage;
