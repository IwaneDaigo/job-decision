import {
  Button,
  Card,
  CardBody,
  HStack,
  Spacer,
  Text,
  VStack
} from "@chakra-ui/react";
import { InfoIcon } from "@chakra-ui/icons";
import type { Recommendation } from "@job-decision/shared";
import { formatDeadline } from "../lib/date";
import { PriorityBadge } from "./PriorityBadge";
import { StatusBadge } from "./StatusBadge";

type RecommendationCardProps = {
  recommendation: Recommendation;
  rank: number;
  onReasonClick: (recommendation: Recommendation) => void;
};

export function RecommendationCard({
  recommendation,
  rank,
  onReasonClick
}: RecommendationCardProps): JSX.Element {
  const deadlineLabel: string | null = formatDeadline(recommendation.deadlineAt);
  const borderColor: string = recommendation.priorityLabel === "high" ? "red.300" : "gray.200";
  const bgColor: string = recommendation.priorityLabel === "high" ? "red.50" : "white";

  return (
    <Card borderWidth="1px" borderColor={borderColor} bg={bgColor} shadow="sm">
      <CardBody>
        <VStack align="stretch" spacing={4}>
          <HStack spacing={3} align="start">
            <Text
              bg="gray.900"
              color="white"
              borderRadius="full"
              fontSize="sm"
              fontWeight="bold"
              minW="32px"
              h="32px"
              lineHeight="32px"
              textAlign="center"
            >
              {rank}
            </Text>
            <VStack align="start" spacing={1}>
              <Text fontSize="sm" color="gray.600">
                {recommendation.companyName}
              </Text>
              <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" lineHeight="1.25">
                {recommendation.recommendedAction}
              </Text>
            </VStack>
            <Spacer />
          </HStack>

          <HStack spacing={2} flexWrap="wrap">
            <PriorityBadge priorityLabel={recommendation.priorityLabel} />
            <StatusBadge status={recommendation.status} />
            {deadlineLabel === null ? null : (
              <Text color="red.600" fontSize="sm" fontWeight="bold">
                締切 {deadlineLabel}
              </Text>
            )}
          </HStack>

          <Button
            leftIcon={<InfoIcon />}
            variant="outline"
            colorScheme="blue"
            alignSelf="start"
            onClick={(): void => onReasonClick(recommendation)}
          >
            理由を見る
          </Button>
        </VStack>
      </CardBody>
    </Card>
  );
}
