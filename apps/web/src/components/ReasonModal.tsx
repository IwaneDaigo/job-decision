import {
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  VStack
} from "@chakra-ui/react";
import type { Recommendation } from "@job-decision/shared";

type ReasonModalProps = {
  isOpen: boolean;
  onClose: () => void;
  recommendation: Recommendation | null;
};

export function ReasonModal({
  isOpen,
  onClose,
  recommendation
}: ReasonModalProps): JSX.Element {
  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent borderRadius="8px">
        <ModalHeader>おすすめ理由</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          {recommendation === null ? null : (
            <VStack align="stretch" spacing={3}>
              <Text fontSize="lg" fontWeight="bold">
                {recommendation.companyName}
              </Text>
              <Text color="gray.700">{recommendation.reason.summary}</Text>
              <VStack align="stretch" spacing={2}>
                {recommendation.reason.factors.map((factor: string): JSX.Element => (
                  <Text key={factor} color="gray.600" fontSize="sm">
                    {factor}
                  </Text>
                ))}
              </VStack>
              {recommendation.deadlineAt === undefined ? null : (
                <Text color="red.600" fontWeight="semibold">
                  締切が近いため、今日の対応対象です。
                </Text>
              )}
            </VStack>
          )}
        </ModalBody>
        <ModalFooter>
          <Button colorScheme="blue" onClick={onClose}>
            閉じる
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
