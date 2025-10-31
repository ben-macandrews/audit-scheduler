'use client';

import { DateRangePicker as AriaDateRangePicker, Label, Group, DateInput, DateSegment, Button, Popover, Dialog, Calendar, CalendarGrid, CalendarCell, Heading } from 'react-aria-components';
import { CalendarDate } from '@internationalized/date';

interface DateRangePickerProps {
  label: string;
  value: { start: CalendarDate | null; end: CalendarDate | null };
  onChange: (value: { start: CalendarDate | null; end: CalendarDate | null }) => void;
}

export default function DateRangePicker({ label, value, onChange }: DateRangePickerProps) {
  return (
    <AriaDateRangePicker
      value={value.start && value.end ? { start: value.start, end: value.end } : null}
      onChange={(range) => {
        if (range) {
          onChange({ start: range.start, end: range.end });
        } else {
          onChange({ start: null, end: null });
        }
      }}
      className="group flex flex-col gap-1"
    >
      <Label className="text-sm font-medium text-gray-700">{label}</Label>
      <Group className="flex w-full items-center rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-opacity-20">
        <DateInput slot="start" className="flex flex-1 items-center gap-1">
          {(segment) => (
            <DateSegment
              segment={segment}
              className="rounded px-1 py-0.5 text-base tabular-nums outline-none focus:bg-blue-500 focus:text-white data-[placeholder]:text-gray-400"
            />
          )}
        </DateInput>
        <span aria-hidden="true" className="px-2 text-gray-400">–</span>
        <DateInput slot="end" className="flex flex-1 items-center gap-1">
          {(segment) => (
            <DateSegment
              segment={segment}
              className="rounded px-1 py-0.5 text-base tabular-nums outline-none focus:bg-blue-500 focus:text-white data-[placeholder]:text-gray-400"
            />
          )}
        </DateInput>
        <Button className="ml-2 text-gray-400 outline-none focus:text-blue-500">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </Button>
      </Group>
      <Popover className="overflow-auto rounded-lg border border-gray-200 bg-white p-6 shadow-lg" placement="bottom start">
        <Dialog className="outline-none">
          <Calendar className="w-full">
            <header className="mb-4 flex items-center justify-between">
              <Button
                slot="previous"
                className="rounded p-2 outline-none hover:bg-gray-100 focus:ring-2 focus:ring-blue-500"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Button>
              <Heading className="text-lg font-semibold text-gray-900" />
              <Button
                slot="next"
                className="rounded p-2 outline-none hover:bg-gray-100 focus:ring-2 focus:ring-blue-500"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </header>
            <CalendarGrid className="border-separate border-spacing-1">
              {(date) => (
                <CalendarCell
                  date={date}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded outline-none hover:bg-gray-100 focus:ring-2 focus:ring-blue-500 selected:bg-blue-500 selected:text-white disabled:cursor-default disabled:text-gray-300 [&[data-selection-start]]:bg-blue-500 [&[data-selection-start]]:text-white [&[data-selection-end]]:bg-blue-500 [&[data-selection-end]]:text-white"
                />
              )}
            </CalendarGrid>
          </Calendar>
        </Dialog>
      </Popover>
    </AriaDateRangePicker>
  );
}
