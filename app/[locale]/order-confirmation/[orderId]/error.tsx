"use client";

import { Button, ErrorCard, PageContainer } from "@/components/shared";
import appRoutes from "@/routes/appRoutes";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

interface OrderConfirmationErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const OrderConfirmationError = ({
  error,
  reset
}: Readonly<OrderConfirmationErrorProps>): React.ReactElement => {
  const { t } = useTranslation();

  useEffect(() => {
    console.error("Order confirmation error:", error);
  }, [error]);

  return (
    <PageContainer>
      <ErrorCard title={t("pageNotFound")} message={error.message}>
        <div className="flex gap-3">
          <Button variant="primary" onClick={reset}>
            {t("tryAgain")}
          </Button>
          <Button variant="secondary" href={appRoutes.rootPath()}>
            {t("continueShopping")}
          </Button>
        </div>
      </ErrorCard>
    </PageContainer>
  );
};

export default OrderConfirmationError;
