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
  originalTotal: number;
  discountAmount: number;
  couponCode: string | null;
  createdAt: Date;
  successTitle: string;
  successMessage: string;
  orderIdLabel: string;
  totalLabel: string;
  originalTotalLabel: string;
  youSavedLabel: string;
  couponUsedLabel: string;
  dateLabel: string;
  continueShoppingLabel: string;
}

const OrderConfirmationContent = ({
  orderId,
  totalPrice,
  originalTotal,
  discountAmount,
  couponCode,
  createdAt,
  successTitle,
  successMessage,
  orderIdLabel,
  totalLabel,
  originalTotalLabel,
  youSavedLabel,
  couponUsedLabel,
  dateLabel,
  continueShoppingLabel
}: Readonly<OrderConfirmationContentProps>): React.ReactElement => {
  const hasDiscount = discountAmount > 0;

  const descriptionItems: DescriptionListItem[] = [
    {
      label: orderIdLabel,
      value: (
        <Text size="sm" weight="medium" mono>
          {orderId}
        </Text>
      )
    },
    ...(hasDiscount
      ? [
          {
            label: originalTotalLabel,
            value: (
              <Text className="text-gray-500 line-through dark:text-gray-400">
                <Price value={originalTotal} />
              </Text>
            )
          },
          {
            label: youSavedLabel,
            value: (
              <Text
                weight="medium"
                className="text-green-700 dark:text-green-400"
              >
                −<Price value={discountAmount} />
              </Text>
            )
          }
        ]
      : []),
    ...(hasDiscount && couponCode
      ? [
          {
            label: couponUsedLabel,
            value: (
              <Text size="sm" weight="medium" mono>
                {couponCode}
              </Text>
            )
          }
        ]
      : []),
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
