import { Loading, PageContainer } from "@/components/shared";

const LoadingPage = (): React.ReactElement => {
  return (
    <PageContainer className="flex min-h-[50vh] items-center justify-center">
      <Loading />
    </PageContainer>
  );
};

export default LoadingPage;
