import {
  Button,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  VStack
} from "@chakra-ui/react";
import { type ChangeEvent, type FormEvent, useState } from "react";

type ApplicationFormModalProps = {
  isOpen: boolean;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (companyName: string) => Promise<void>;
};

export function ApplicationFormModal({
  isOpen,
  isSubmitting,
  onClose,
  onSubmit
}: ApplicationFormModalProps): JSX.Element {
  const [companyName, setCompanyName] = useState<string>("");
  const isSubmitDisabled: boolean = companyName.trim().length === 0 || isSubmitting;

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    if (isSubmitDisabled) {
      return;
    }

    await onSubmit(companyName.trim());
    setCompanyName("");
  }

  function handleClose(): void {
    if (isSubmitting) {
      return;
    }

    setCompanyName("");
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} isCentered>
      <ModalOverlay />
      <ModalContent as="form" borderRadius="8px" onSubmit={handleSubmit}>
        <ModalHeader>企業を追加</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4}>
            <FormControl isRequired>
              <FormLabel>企業名</FormLabel>
              <Input
                value={companyName}
                placeholder="例: 株式会社ミライ採用"
                onChange={(event: ChangeEvent<HTMLInputElement>): void => {
                  setCompanyName(event.target.value);
                }}
              />
            </FormControl>
          </VStack>
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={handleClose} isDisabled={isSubmitting}>
            キャンセル
          </Button>
          <Button
            type="submit"
            colorScheme="blue"
            isLoading={isSubmitting}
            isDisabled={isSubmitDisabled}
          >
            追加
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
