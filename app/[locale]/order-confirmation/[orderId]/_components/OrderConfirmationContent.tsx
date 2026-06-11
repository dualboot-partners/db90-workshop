import OrderSummaryBreakdown from "@/components/OrderSummaryBreakdown/OrderSummaryBreakdown";
import SavingsPill from "@/components/SavingsPill/SavingsPill";
import {
  DescriptionList,
  Link,
  PageContainer,
  Text
} from "@/components/shared";
import type { DescriptionListItem } from "@/components/shared/DescriptionList/DescriptionList";
import appRoutes from "@/routes/appRoutes";
import type { OrderSummary } from "@/types/orderSummary";
import { formatDate } from "@/utils/formatDate";

export type OrderConfirmationVariant = "confirmation" | "detail";

interface OrderConfirmationContentProps {
  orderId: string;
  createdAt: Date;
  summary: OrderSummary;
  variant: OrderConfirmationVariant;
  successTitle?: string;
  successMessage?: string;
  orderDetailTitle?: string;
  orderIdLabel: string;
  dateLabel: string;
  continueShoppingLabel: string;
}

const OrderConfirmationContent = ({
  orderId,
  createdAt,
  summary,
  variant,
  successTitle,
  successMessage,
  orderDetailTitle,
  orderIdLabel,
  dateLabel,
  continueShoppingLabel
}: Readonly<OrderConfirmationContentProps>): React.ReactElement => {
  const totalSavings = summary.productDiscountSavings + summary.couponSavings;

  const descriptionItems: DescriptionListItem[] = [
    {
      label: orderIdLabel,
      value: (
        <Text size="sm" weight="medium" mono>
          {orderId}
        </Text>
      )
    },
    {
      label: dateLabel,
      value: <Text>{formatDate(createdAt)}</Text>
    }
  ];

  const heading = variant === "detail" ? orderDetailTitle : successTitle;
  const subheading = variant === "confirmation" ? successMessage : undefined;

  return (
    <PageContainer maxWidth="xl" className="text-center">
      <div className="loop-card mb-6 text-left">
        {heading && (
          <Text as="h1" size="2xl" weight="bold" className="mb-2 text-center">
            {heading}
          </Text>
        )}
        {subheading && (
          <Text as="p" variant="muted" className="mb-6 text-center">
            {subheading}
          </Text>
        )}

        <DescriptionList items={descriptionItems} className="mb-6" />

        <OrderSummaryBreakdown summary={summary} className="mb-4" />

        {totalSavings > 0 && (
          <div className="flex justify-center">
            <SavingsPill totalSavings={totalSavings} />
          </div>
        )}
      </div>

      <Link
        href={appRoutes.rootPath()}
        className="loop-button-primary inline-block rounded-md px-6 py-2.5"
      >
        {continueShoppingLabel}
      </Link>
    </PageContainer>
  );
};

export default OrderConfirmationContent;
