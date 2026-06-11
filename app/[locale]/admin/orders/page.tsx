import AdminOrdersContent from "@/app/[locale]/admin/orders/_components/AdminOrdersContent";
import appRoutes from "@/routes/appRoutes";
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
    status: o.status,
    createdAt: o.createdAt,
    detailHref: `/${locale}${appRoutes.orderDetailPath(o.id)}`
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
    />
  );
};

export default AdminOrdersPage;
