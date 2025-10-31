'use client';

import { Select, Label, Button, SelectValue, Popover, ListBox, ListBoxItem } from 'react-aria-components';

interface Auditor {
  id: string;
  name: string;
}

// Mock data - replace with your actual data source
const auditors: Auditor[] = [
  { id: '1', name: 'John Smith' },
  { id: '2', name: 'Sarah Johnson' },
  { id: '3', name: 'Michael Chen' },
  { id: '4', name: 'Emily Rodriguez' },
  { id: '5', name: 'David Kumar' },
];

interface AuditorSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export default function AuditorSelect({ value, onChange }: AuditorSelectProps) {
  return (
    <Select
      selectedKey={value}
      onSelectionChange={(key) => onChange(key as string)}
      className="group flex flex-col gap-1"
    >
      <Label className="text-sm font-medium text-gray-700">Lead Auditor</Label>
      <Button className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 text-left text-base shadow-sm outline-none transition-all hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20">
        <SelectValue className="text-gray-900 data-[placeholder]:text-gray-400" />
        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </Button>
      <Popover className="w-[--trigger-width] overflow-auto rounded-lg border border-gray-200 bg-white shadow-lg">
        <ListBox className="max-h-60 p-1 outline-none">
          {auditors.map((auditor) => (
            <ListBoxItem
              key={auditor.id}
              id={auditor.id}
              textValue={auditor.name}
              className="cursor-pointer rounded px-4 py-2 text-sm outline-none hover:bg-blue-50 focus:bg-blue-100 selected:bg-blue-500 selected:text-white"
            >
              {auditor.name}
            </ListBoxItem>
          ))}
        </ListBox>
      </Popover>
    </Select>
  );
}
