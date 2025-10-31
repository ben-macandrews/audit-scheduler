'use client';

import { useState } from 'react';
import { Form, Button } from 'react-aria-components';
import { CalendarDate } from '@internationalized/date';
import SiteSearch from './SiteSearch';
import RadioGroupField from './RadioGroupField';
import DateRangePicker from './DateRangePicker';
import AuditorSelect from './AuditorSelect';

interface Site {
  id: string;
  name: string;
}

interface FormData {
  site: Site | null;
  auditType: string;
  announcementType: string;
  pillarType: string;
  dateRange: { start: CalendarDate | null; end: CalendarDate | null };
  leadAuditor: string;
}

export default function AuditScheduler() {
  const [formData, setFormData] = useState<FormData>({
    site: null,
    auditType: 'SMETA',
    announcementType: '',
    pillarType: '',
    dateRange: { start: null, end: null },
    leadAuditor: '',
  });

  const [showSuccess, setShowSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { key: 'site', label: 'Select Site' },
    { key: 'auditType', label: 'Audit Category' },
    { key: 'announcementType', label: 'Announcement Type' },
    { key: 'pillarType', label: 'Audit Pillar' },
    { key: 'dateRange', label: 'Audit Dates' },
    { key: 'leadAuditor', label: 'Lead Auditor' },
  ];

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return formData.site !== null;
      case 1:
        return formData.auditType !== '';
      case 2:
        return formData.announcementType !== '';
      case 3:
        return formData.pillarType !== '';
      case 4:
        return formData.dateRange.start !== null && formData.dateRange.end !== null;
      case 5:
        return formData.leadAuditor !== '';
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canProceed()) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setFormData({
          site: null,
          auditType: 'SMETA',
          announcementType: '',
          pillarType: '',
          dateRange: { start: null, end: null },
          leadAuditor: '',
        });
        setCurrentStep(0);
      }, 3000);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && canProceed()) {
      e.preventDefault();
      if (currentStep === steps.length - 1) {
        handleSubmit(e as any);
      } else {
        handleNext();
      }
    }
  };

  if (showSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
        <div className="w-full max-w-2xl rounded-2xl bg-white p-12 text-center shadow-xl">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <svg className="h-10 w-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="mb-3 text-3xl font-bold text-gray-900">Audit Scheduled Successfully!</h2>
          <p className="text-lg text-gray-600">
            Your audit has been scheduled for <strong>{formData.site?.name}</strong>
          </p>
          <p className="mt-2 text-gray-500">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="mx-auto max-w-2xl pt-8 pb-12">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Schedule an Audit</h1>
          <p className="text-gray-600">Complete the steps below to schedule your audit</p>
        </div>

        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.key} className="flex flex-1 items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                      index < currentStep
                        ? 'bg-green-500 text-white'
                        : index === currentStep
                        ? 'bg-blue-600 text-white ring-4 ring-blue-200'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {index < currentStep ? (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="text-sm font-semibold">{index + 1}</span>
                    )}
                  </div>
                  <span className="mt-2 hidden text-xs font-medium text-gray-600 sm:block">{step.label}</span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 transition-all ${
                      index < currentStep ? 'bg-green-500' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <Form onSubmit={handleSubmit} className="rounded-2xl bg-white p-8 shadow-xl" onKeyDown={handleKeyDown}>
          <div className="mb-8">
            {currentStep === 0 && (
              <div className="animate-fadeIn">
                <SiteSearch
                  value={formData.site}
                  onSelect={(site) => setFormData({ ...formData, site })}
                />
              </div>
            )}

            {currentStep === 1 && (
              <div className="animate-fadeIn">
                <RadioGroupField
                  label="Audit Category"
                  options={[
                    { value: 'SMETA', label: 'SMETA Audit' },
                    { value: 'Non-SMETA', label: 'Non-SMETA Audit' },
                  ]}
                  value={formData.auditType}
                  onChange={(value) => setFormData({ ...formData, auditType: value })}
                />
              </div>
            )}

            {currentStep === 2 && (
              <div className="animate-fadeIn">
                <RadioGroupField
                  label="Announcement Type"
                  options={[
                    { value: 'Announced', label: 'Announced' },
                    { value: 'Semi-announced', label: 'Semi-announced' },
                    { value: 'Unannounced', label: 'Unannounced' },
                  ]}
                  value={formData.announcementType}
                  onChange={(value) => setFormData({ ...formData, announcementType: value })}
                />
              </div>
            )}

            {currentStep === 3 && (
              <div className="animate-fadeIn">
                <RadioGroupField
                  label="Audit Pillar"
                  options={[
                    { value: '2-pillar', label: '2-Pillar' },
                    { value: '4-pillar', label: '4-Pillar' },
                  ]}
                  value={formData.pillarType}
                  onChange={(value) => setFormData({ ...formData, pillarType: value })}
                />
              </div>
            )}

            {currentStep === 4 && (
              <div className="animate-fadeIn">
                <DateRangePicker
                  label="Audit Dates"
                  value={formData.dateRange}
                  onChange={(dateRange) => setFormData({ ...formData, dateRange })}
                />
              </div>
            )}

            {currentStep === 5 && (
              <div className="animate-fadeIn">
                <AuditorSelect
                  value={formData.leadAuditor}
                  onChange={(value) => setFormData({ ...formData, leadAuditor: value })}
                />
              </div>
            )}
          </div>

          <div className="flex gap-3">
            {currentStep > 0 && (
              <Button
                type="button"
                onPress={handleBack}
                className="flex-1 rounded-lg border-2 border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50"
              >
                Back
              </Button>
            )}
            <Button
              type={currentStep === steps.length - 1 ? 'submit' : 'button'}
              onPress={currentStep === steps.length - 1 ? undefined : handleNext}
              isDisabled={!canProceed()}
              className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-blue-600"
            >
              {currentStep === steps.length - 1 ? 'Schedule Audit' : 'Continue'}
            </Button>
          </div>

          <div className="mt-4 text-center text-sm text-gray-500">
            Press <kbd className="rounded bg-gray-100 px-2 py-1 font-mono">Enter</kbd> to continue
          </div>
        </Form>
      </div>
    </div>
  );
}
