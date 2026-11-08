import { Button, Group, Modal, Text } from '@mantine/core';
import { tokens } from '@/theme';

type DiscardConfirmProps = {
  opened: boolean;
  onKeepEditing: () => void;
  onDiscard: () => void;
};

export function DiscardConfirm({ opened, onKeepEditing, onDiscard }: DiscardConfirmProps) {
  return (
    <Modal
      opened={opened}
      onClose={onKeepEditing}
      withCloseButton={false}
      centered
      size={380}
      radius="lg"
      padding={22}
      shadow="none"
      zIndex={300}
      overlayProps={{ backgroundOpacity: tokens.overlayOpacity }}
    >
      <Text fz={17} fw={600}>
        Discard changes?
      </Text>
      <Text fz={14} lh="21px" c="dimmed" mt={8}>
        You have unsaved changes. If you leave now, they’ll be lost.
      </Text>
      <Group justify="flex-end" gap={10} mt={18}>
        <Button variant="default" onClick={onKeepEditing}>
          Keep editing
        </Button>
        <Button color={tokens.danger} onClick={onDiscard}>
          Discard
        </Button>
      </Group>
    </Modal>
  );
}
