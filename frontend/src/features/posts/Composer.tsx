import {
  Button,
  Divider,
  Group,
  Menu,
  Modal,
  Stack,
  Text,
  Textarea,
  TextInput,
  UnstyledButton,
} from '@mantine/core';
import { IconCheck, IconChevronDown } from '@tabler/icons-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/StatusBadge';
import { StepNumber } from '@/components/StepNumber';
import { DiscardConfirm } from '@/features/posts/DiscardConfirm';
import { STATUSES } from '@/features/posts/statuses';
import { useSavePostMutation } from '@/features/posts/useSavePostMutation';
import { tokens } from '@/theme';
import type { Post, Status } from '@/types/post';

type ComposerProps = {
  post?: Post;
  status: Status;
  onClose: () => void;
};

export function Composer({ post, status, onClose }: ComposerProps) {
  const initial = {
    title: post?.title ?? '',
    content: post?.content ?? '',
    status: post?.status ?? status,
  };
  const [values, setValues] = useState(initial);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const save = useSavePostMutation();

  const isDirty =
    values.title !== initial.title ||
    values.content !== initial.content ||
    values.status !== initial.status;

  // Every close path (×, Cancel, Esc, click outside) goes through here.
  const requestClose = () => (isDirty ? setConfirmOpen(true) : onClose());

  const handleSave = () => save.mutate({ id: post?.id, input: values }, { onSuccess: onClose });

  return (
    <>
      <Modal.Root
        opened
        onClose={requestClose}
        centered
        size={580}
        radius="lg"
        padding={0}
        shadow={tokens.composerShadow}
      >
        <Modal.Overlay backgroundOpacity={tokens.overlayOpacity} />
        <Modal.Content>
          <Modal.Header px={20} py={14}>
            <Group gap={12}>
              <Modal.Title fz={16} fw={600}>
                {post ? 'Edit post' : 'New post'}
              </Modal.Title>
              <Menu width={184} position="bottom-start" radius="md" shadow={tokens.menuShadow}>
                <Menu.Target>
                  <UnstyledButton
                    aria-label="Status"
                    bd={`1px solid ${tokens.border}`}
                    bdrs={6}
                    px={6}
                    py={4}
                  >
                    <Group component="span" gap={4}>
                      <StatusBadge status={values.status} />
                      <IconChevronDown size={16} color={tokens.textMuted} />
                    </Group>
                  </UnstyledButton>
                </Menu.Target>
                <Menu.Dropdown>
                  {STATUSES.map(({ value }, index) => (
                    <Menu.Item
                      key={value}
                      onClick={() => setValues({ ...values, status: value })}
                      rightSection={
                        value === values.status && <IconCheck size={16} color={tokens.check} />
                      }
                    >
                      <Group component="span" gap={6}>
                        <StepNumber step={index + 1} />
                        <StatusBadge status={value} />
                      </Group>
                    </Menu.Item>
                  ))}
                </Menu.Dropdown>
              </Menu>
            </Group>
            <Modal.CloseButton />
          </Modal.Header>
          <Divider color={tokens.border} />
          <Modal.Body>
            <Stack px={20} py={18} gap={12}>
              <TextInput
                size="md"
                placeholder="Title"
                aria-label="Title"
                value={values.title}
                onChange={(e) => setValues({ ...values, title: e.currentTarget.value })}
              />
              <Textarea
                rows={8}
                placeholder="What do you want to post?"
                aria-label="Content"
                value={values.content}
                onChange={(e) => setValues({ ...values, content: e.currentTarget.value })}
              />
              {save.isError && (
                <Text fz={13} c={tokens.danger}>
                  Couldn’t save post.
                </Text>
              )}
            </Stack>
            <Divider color={tokens.border} />
            <Group justify="flex-end" gap={10} px={20} py={12}>
              <Button variant="default" onClick={requestClose}>
                Cancel
              </Button>
              <Button
                disabled={!values.content.trim()}
                loading={save.isPending}
                onClick={handleSave}
              >
                Save
              </Button>
            </Group>
          </Modal.Body>
        </Modal.Content>
      </Modal.Root>
      <DiscardConfirm
        opened={confirmOpen}
        onKeepEditing={() => setConfirmOpen(false)}
        onDiscard={onClose}
      />
    </>
  );
}
