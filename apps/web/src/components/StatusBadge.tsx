import { Badge, type BadgeProps } from "@chakra-ui/react";
import type { ApplicationStatus } from "@job-decision/shared";

type StatusBadgeProps = {
  status: ApplicationStatus;
};

const statusLabels: Record<ApplicationStatus, string> = {
  entry_sheet: "ES",
  interview: "面接",
  research: "企業研究",
  deadline_risk: "締切危険",
  waiting: "待機"
};

const statusColorSchemes: Record<ApplicationStatus, BadgeProps["colorScheme"]> = {
  entry_sheet: "blue",
  interview: "purple",
  research: "green",
  deadline_risk: "red",
  waiting: "gray"
};

export function StatusBadge({ status }: StatusBadgeProps): JSX.Element {
  const label: string = statusLabels[status];
  const colorScheme: BadgeProps["colorScheme"] = statusColorSchemes[status];

  return (
    <Badge colorScheme={colorScheme} variant="subtle" px={2} py={1} fontSize="xs">
      {label}
    </Badge>
  );
}
