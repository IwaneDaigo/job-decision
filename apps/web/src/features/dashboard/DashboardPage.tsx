import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Container,
  Grid,
  GridItem,
  HStack,
  Heading,
  Skeleton,
  Text,
  VStack,
  useDisclosure,
  useToast
} from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ApplicationFormModal } from "../../components/ApplicationFormModal";
import { ApplicationListItem } from "../../components/ApplicationListItem";
import { RecommendationCard } from "../../components/RecommendationCard";
import { ReasonModal } from "../../components/ReasonModal";
import {
  createApplication,
  type CreateApplicationInput,
  type CreateApplicationResult
} from "../applications/api/createApplication";
import { useDashboard } from "./hooks/useDashboard";
import type { Recommendation } from "@job-decision/shared";

export function DashboardPage(): JSX.Element {
  const reasonModal = useDisclosure();
  const formModal = useDisclosure();
  const queryClient = useQueryClient();
  const toast = useToast();
  const [selectedRecommendation, setSelectedRecommendation] =
    useState<Recommendation | null>(null);

  const dashboardQuery = useDashboard();
  const createApplicationMutation = useMutation<
    CreateApplicationResult,
    Error,
    CreateApplicationInput
  >({
    mutationFn: createApplication,
    onSuccess: async (): Promise<void> => {
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast({
        title: "企業を追加しました",
        status: "success",
        duration: 2200,
        isClosable: true
      });
      formModal.onClose();
    },
    onError: (): void => {
      toast({
        title: "企業を追加できませんでした",
        status: "error",
        duration: 2600,
        isClosable: true
      });
    }
  });

  function handleReasonClick(recommendation: Recommendation): void {
    setSelectedRecommendation(recommendation);
    reasonModal.onOpen();
  }

  async function handleCreateApplication(companyName: string): Promise<void> {
    await createApplicationMutation.mutateAsync({ companyName });
  }

  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="1180px" py={{ base: 5, md: 8 }}>
        <VStack align="stretch" spacing={5}>
          <HStack justify="space-between" align="center">
            <Box>
              <Text color="gray.600" fontSize="sm" fontWeight="semibold">
                今日の意思決定
              </Text>
              <Heading size={{ base: "lg", md: "xl" }}>今やることだけ見る</Heading>
            </Box>
            <Button leftIcon={<AddIcon />} colorScheme="blue" onClick={formModal.onOpen}>
              企業追加
            </Button>
          </HStack>

          {dashboardQuery.isPending ? (
            <DashboardSkeleton />
          ) : dashboardQuery.isError ? (
            <Alert status="error" borderRadius="8px">
              <AlertIcon />
              今日やることを取得できませんでした。
            </Alert>
          ) : (
            <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={5}>
              <GridItem>
                <Card shadow="sm">
                  <CardHeader pb={2}>
                    <Heading size="md">今日やること TOP3</Heading>
                  </CardHeader>
                  <CardBody pt={0}>
                    <VStack align="stretch" spacing={3}>
                      {dashboardQuery.data.topRecommendations.length === 0 ? (
                        <SectionEmptyText text="今日すぐに対応が必要な企業はありません。" />
                      ) : (
                        dashboardQuery.data.topRecommendations.map(
                          (recommendation: Recommendation, index: number): JSX.Element => (
                            <RecommendationCard
                              key={recommendation.applicationId}
                              recommendation={recommendation}
                              rank={index + 1}
                              onReasonClick={handleReasonClick}
                            />
                          )
                        )
                      )}
                    </VStack>
                  </CardBody>
                </Card>
              </GridItem>

              <GridItem>
                <VStack align="stretch" spacing={5}>
                  <Card borderWidth="1px" borderColor="red.200" bg="red.50" shadow="sm">
                    <CardHeader pb={2}>
                      <Heading size="sm" color="red.700">
                        危険アラート
                      </Heading>
                    </CardHeader>
                    <CardBody pt={0}>
                      <VStack align="stretch" spacing={3}>
                        {dashboardQuery.data.dangerAlerts.length === 0 ? (
                          <SectionEmptyText text="今すぐ確認が必要な危険アラートはありません。" />
                        ) : (
                          dashboardQuery.data.dangerAlerts.map(
                            (alert: Recommendation): JSX.Element => (
                              <Alert
                                key={alert.applicationId}
                                status="error"
                                borderRadius="8px"
                                alignItems="start"
                              >
                                <AlertIcon mt={1} />
                                <Box>
                                  <Text fontWeight="bold">{alert.companyName}</Text>
                                  <Text fontSize="sm">{alert.recommendedAction}</Text>
                                </Box>
                              </Alert>
                            )
                          )
                        )}
                      </VStack>
                    </CardBody>
                  </Card>

                  <Card shadow="sm">
                    <CardHeader pb={2}>
                      <Heading size="sm">今はやらなくていい企業</Heading>
                    </CardHeader>
                    <CardBody pt={0}>
                      <VStack align="stretch" spacing={3}>
                        {dashboardQuery.data.deferredApplications.length === 0 ? (
                          <SectionEmptyText text="後回しにしてよい企業はありません。" />
                        ) : (
                          dashboardQuery.data.deferredApplications.map(
                            (application: Recommendation): JSX.Element => (
                              <ApplicationListItem
                                key={application.applicationId}
                                application={application}
                              />
                            )
                          )
                        )}
                      </VStack>
                    </CardBody>
                  </Card>
                </VStack>
              </GridItem>
            </Grid>
          )}
        </VStack>
      </Container>

      <ReasonModal
        isOpen={reasonModal.isOpen}
        onClose={reasonModal.onClose}
        recommendation={selectedRecommendation}
      />
      <ApplicationFormModal
        isOpen={formModal.isOpen}
        isSubmitting={createApplicationMutation.isPending}
        onClose={formModal.onClose}
        onSubmit={handleCreateApplication}
      />
    </Box>
  );
}

type SectionEmptyTextProps = {
  text: string;
};

function SectionEmptyText({ text }: SectionEmptyTextProps): JSX.Element {
  return (
    <Text color="gray.600" fontSize="sm">
      {text}
    </Text>
  );
}

function DashboardSkeleton(): JSX.Element {
  return (
    <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={5}>
      <GridItem>
        <VStack align="stretch" spacing={3}>
          <Skeleton h="172px" borderRadius="8px" />
          <Skeleton h="172px" borderRadius="8px" />
          <Skeleton h="172px" borderRadius="8px" />
        </VStack>
      </GridItem>
      <GridItem>
        <VStack align="stretch" spacing={5}>
          <Skeleton h="132px" borderRadius="8px" />
          <Skeleton h="220px" borderRadius="8px" />
        </VStack>
      </GridItem>
    </Grid>
  );
}
