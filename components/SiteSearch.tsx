'use client';

import { ComboBox, Label, Input, Popover, ListBox, ListBoxItem, Button } from 'react-aria-components';
import { useState } from 'react';

interface Site {
  id: string;
  name: string;
}

// Mock data - replace with your actual data source
const sites: Site[] = [
  { id: '1', name: 'Manufacturing Plant - Shanghai' },
  { id: '2', name: 'Warehouse - London' },
  { id: '3', name: 'Office - New York' },
  { id: '4', name: 'Factory - Mumbai' },
  { id: '5', name: 'Distribution Center - Berlin' },
];

interface SiteSearchProps {
  onSelect: (site: Site | null) => void;
  value: Site | null;
}

export default function SiteSearch({ onSelect, value }: SiteSearchProps) {
  const [filterText, setFilterText] = useState('');

  const filteredSites = sites.filter(site =>
    site.name.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="w-full">
      <ComboBox
        className="group flex flex-col gap-1"
        onSelectionChange={(key) => {
          const selected = sites.find(s => s.id === key);
          onSelect(selected || null);
        }}
        selectedKey={value?.id || null}
        onInputChange={setFilterText}
      >
        <Label className="text-sm font-medium text-gray-700">Select Site</Label>
        <div className="relative">
          <Input
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 pr-10 text-base shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20"
            placeholder="Search for a site..."
          />
          <Button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Button>
        </div>
        <Popover className="w-[--trigger-width] overflow-auto rounded-lg border border-gray-200 bg-white shadow-lg">
          <ListBox className="max-h-60 p-1 outline-none" items={filteredSites}>
            {(site) => (
              <ListBoxItem
                key={site.id}
                id={site.id}
                textValue={site.name}
                className="cursor-pointer rounded px-4 py-2 text-sm outline-none hover:bg-blue-50 focus:bg-blue-100 selected:bg-blue-500 selected:text-white"
              >
                {site.name}
              </ListBoxItem>
            )}
          </ListBox>
        </Popover>
      </ComboBox>
    </div>
  );
}
