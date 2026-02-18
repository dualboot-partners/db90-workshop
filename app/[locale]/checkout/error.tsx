"use client";

import { Button, ErrorCard, PageContainer } from "@/components/shared";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

interface CheckoutErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const CheckoutError = ({
  error,
  reset
}: Readonly<CheckoutErrorProps>): React.ReactElement => {
  const { t } = useTranslation();

  useEffect(() => {
    console.error("Checkout error:", error);
  }, [error]);

  return (
    <PageContainer>
      <ErrorCard title={t("placeOrderError")} message={error.message}>
        <Button variant="primary" onClick={reset}>
          {t("tryAgain")}
        </Button>
      </ErrorCard>
    </PageContainer>
  );
};

export default CheckoutError;
