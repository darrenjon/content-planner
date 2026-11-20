import { Center } from '@mantine/core';
import { tokens } from '@/theme';

export function StepNumber({ step }: { step: number }) {
  return (
    <Center
      component="span"
      w={20}
      h={20}
      bdrs="50%"
      bg="white"
      bd={`1px solid ${tokens.border}`}
      fz={12}
      fw={500}
      c="dimmed"
    >
      {step}
    </Center>
  );
}
