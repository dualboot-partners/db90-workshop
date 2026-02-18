import {
  DescriptionList,
  Link,
  PageContainer,
  Price,
  Text
} from "@/components/shared";
import type { DescriptionListItem } from "@/components/shared/DescriptionList/DescriptionList";
import appRoutes from "@/routes/appRoutes";
import { formatDate } from "@/utils/formatDate";

interface OrderConfirmationContentProps {
  orderId: string;
  totalPrice: number;
  createdAt: Date;
  successTitle: string;
  successMessage: string;
  orderIdLabel: string;
  totalLabel: string;
  dateLabel: string;
  continueShoppingLabel: string;
}

const OrderConfirmationContent = ({
  orderId,
  totalPrice,
  createdAt,
  successTitle,
  successMessage,
  orderIdLabel,
  totalLabel,
  dateLabel,
  continueShoppingLabel
}: Readonly<OrderConfirmationContentProps>): React.ReactElement => {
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
      label: totalLabel,
      value: (
        <Text weight="semibold">
          <Price value={totalPrice} />
        </Text>
      )
    },
    {
      label: dateLabel,
      value: <Text>{formatDate(createdAt)}</Text>
    }
  ];

  return (
    <PageContainer maxWidth="xl" className="text-center">
      <div className="loop-card mb-6">
        <Text as="h1" size="2xl" weight="bold" className="mb-2">
          {successTitle}
        </Text>
        <Text as="p" variant="muted" className="mb-8">
          {successMessage}
        </Text>
        <DescriptionList items={descriptionItems} className="text-left" />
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
