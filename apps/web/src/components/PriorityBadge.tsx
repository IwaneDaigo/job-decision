import { Badge, type BadgeProps } from "@chakra-ui/react";
import type { PriorityLabel } from "@job-decision/shared";

type PriorityBadgeProps = {
  priorityLabel: PriorityLabel;
};

const priorityMap: Record<PriorityLabel, { label: string; colorScheme: BadgeProps["colorScheme"] }> = {
  high: {
    label: "高優先度",
    colorScheme: "red"
  },
  medium: {
    label: "中優先度",
    colorScheme: "orange"
  },
  low: {
    label: "低優先度",
    colorScheme: "gray"
  }
};

export function PriorityBadge({ priorityLabel }: PriorityBadgeProps): JSX.Element {
  const priority = priorityMap[priorityLabel];

  return (
    <Badge colorScheme={priority.colorScheme} px={2} py={1} fontSize="xs">
      {priority.label}
    </Badge>
  );
}
