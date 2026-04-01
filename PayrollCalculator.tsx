import { useState } from 'react';
import { Container, Title, NumberInput, Button, Table, Text, Paper, Stack } from '@mantine/core';
import { differenceInMinutes, format } from 'date-fns';

// --- 1. THE INTERFACE (The definition of a "WorkShift") ---
// This tells TypeScript exactly what data a shift must contain.
export interface WorkShift {
  id: string;
  startTime: Date;
  endTime: Date;
  hourlyRate: number;
}

// --- 2. THE CALCULATION LOGIC (The "calculatePay" function) ---
// We define this outside the component so it stays "pure" and easy to test.
const calculatePay = (shifts: WorkShift[]) => {
  return shifts.reduce((total, shift) => {
    const minutes = differenceInMinutes(shift.endTime, shift.startTime);
    const hours = minutes / 60;
    return total + (hours * shift.hourlyRate);
  }, 0);
};

// --- 3. THE UI COMPONENT ---
export function PayrollCalculator() {
  // State for our list of shifts
  const [shifts, setShifts] = useState<WorkShift[]>([]);
  
  // State for the current hourly rate input
  const [currentRate, setCurrentRate] = useState<number>(25);

  // This variable automatically updates whenever 'shifts' changes
  const totalPay = calculatePay(shifts);

  // A helper function to add a dummy shift for testing
  const addShift = () => {
    const newShift: WorkShift = {
      id: crypto.randomUUID(),
      startTime: new Date(),
      endTime: new Date(Date.now() + 8 * 60 * 60 * 1000), // 8 hours later
      hourlyRate: currentRate,
    };
    setShifts([...shifts, newShift]);
  };

  return (
    <Container size="sm" py="xl">
      <Paper shadow="xs" p="md" withBorder>
        <Stack>
          <Title order={2}>Payroll Calculator</Title>
          
          <NumberInput
            label="Hourly Rate"
            value={currentRate}
            onChange={(val) => setCurrentRate(Number(val))}
            prefix="$"
          />

          <Button onClick={addShift} variant="light">
            Add 8-Hour Shift (Test)
          </Button>

          <Table mb="xl" verticalSpacing="sm">
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Date</Table.Th>
                <Table.Th>Hours</Table.Th>
                <Table.Th>Amount</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {shifts.map((shift) => (
                <Table.Tr key={shift.id}>
                  <Table.Td>{format(shift.startTime, 'MMM do, yyyy')}</Table.Td>
                  <Table.Td>8</Table.Td>
                  <Table.Td>${(8 * shift.hourlyRate).toFixed(2)}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>

          <Text size="xl" fw={700} ta="right">
            Total Gross Pay: ${totalPay.toFixed(2)}
          </Text>
        </Stack>
      </Paper>
    </Container>
  );
}