import AdminOrdersContent from "@/app/[locale]/admin/orders/_components/AdminOrdersContent";
import { getAllOrders } from "@/services/orderService";
import { initTranslations } from "@/utils/i18n";

interface AdminOrdersPageProps {
  params: Promise<{ locale: string }>;
}

const AdminOrdersPage = async (
  props: AdminOrdersPageProps
): Promise<React.ReactElement> => {
  const { locale } = await props.params;
  const { t } = await initTranslations(locale);
  const orders = await getAllOrders();

  const rows = orders.map((o) => ({
    id: o.id,
    totalPrice: o.totalPrice,
    originalTotal: o.originalTotal,
    discountAmount: o.discountAmount,
    couponCode: o.couponCode,
    status: o.status,
    createdAt: o.createdAt,
    items: o.items.map((item) => ({
      productId: item.productId,
      name: item.product.name,
      quantity: item.quantity,
      unitPrice: item.unitPrice
    }))
  }));

  return (
    <AdminOrdersContent
      orders={rows}
      pageTitle={t("adminOrdersTitle")}
      orderIdColumn={t("orderIdColumn")}
      dateColumn={t("dateColumn")}
      totalColumn={t("totalColumn")}
      statusColumn={t("statusColumn")}
      emptyTitle={t("adminOrdersEmptyTitle")}
      emptyDescription={t("adminOrdersEmptyDescription")}
      backToShopLabel={t("continueShopping")}
      originalSubtotalLabel={t("originalSubtotal")}
      youSavedLabel={t("youSaved")}
      couponUsedLabel={t("couponUsed")}
      finalTotalLabel={t("finalTotal")}
      lineItemsLabel={t("orderItemsLabel")}
      toggleBreakdownLabel={t("toggleBreakdown")}
    />
  );
};

export default AdminOrdersPage;
