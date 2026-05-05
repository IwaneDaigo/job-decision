import { Card, CardBody, HStack, Text, VStack } from "@chakra-ui/react";
import type { Recommendation } from "@job-decision/shared";
import { PriorityBadge } from "./PriorityBadge";
import { StatusBadge } from "./StatusBadge";

type ApplicationListItemProps = {
  application: Recommendation;
};

export function ApplicationListItem({ application }: ApplicationListItemProps): JSX.Element {
  return (
    <Card borderWidth="1px" borderColor="gray.200" shadow="none">
      <CardBody py={3}>
        <HStack justify="space-between" align="center" spacing={3}>
          <VStack align="start" spacing={1}>
            <Text fontWeight="bold">{application.companyName}</Text>
            <Text fontSize="sm" color="gray.600">
              {application.recommendedAction}
            </Text>
          </VStack>
          <HStack spacing={2} flexShrink={0}>
            <StatusBadge status={application.status} />
            <PriorityBadge priorityLabel={application.priorityLabel} />
          </HStack>
        </HStack>
      </CardBody>
    </Card>
  );
}
