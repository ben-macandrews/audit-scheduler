'use client';

import { RadioGroup, Radio, Label } from 'react-aria-components';

interface Option {
  value: string;
  label: string;
}

interface RadioGroupFieldProps {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}

export default function RadioGroupField({ label, options, value, onChange }: RadioGroupFieldProps) {
  return (
    <RadioGroup
      value={value}
      onChange={onChange}
      className="flex flex-col gap-3"
    >
      <Label className="text-sm font-medium text-gray-700">{label}</Label>
      <div className="flex flex-col gap-2">
        {options.map((option) => (
          <Radio
            key={option.value}
            value={option.value}
            className="group flex items-center gap-3 cursor-pointer outline-none"
          >
            {({ isSelected }) => (
              <>
                <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all group-hover:border-blue-400 group-focus-visible:ring-2 group-focus-visible:ring-blue-500 group-focus-visible:ring-opacity-50 ${
                  isSelected
                    ? 'border-blue-500 border-[6px]'
                    : 'border-gray-300'
                }`}>
                </div>
                <span className="text-base text-gray-700 group-hover:text-gray-900">
                  {option.label}
                </span>
              </>
            )}
          </Radio>
        ))}
      </div>
    </RadioGroup>
  );
}
