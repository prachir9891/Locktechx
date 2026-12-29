import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { submitBusinessInquiry } from '../../services/api';

const BUSINESS_TYPES = [
  'Smartphone Distributor',
  'Mobile Retailer / Multi-Brand Store',
  'NBFC / Lending Partner',
  'Consumer Finance Program',
  'Other Business Partner',
];

const VOLUME_BANDS = [
  'Up to 100 devices / month',
  '100 – 500 devices / month',
  '500 – 2,500 devices / month',
  '2,500+ devices / month',
];

export default function InquiryForm({
  sourcePage = 'contact',
  submitLabel = 'Submit Business Inquiry',
  defaultBusinessType = '',
}) {
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '', mode: '' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      companyName: '',
      businessEmail: '',
      phoneNumber: '',
      businessType: defaultBusinessType,
      cityState: '',
      estimatedVolume: '',
      message: '',
    },
  });

  const onSubmit = async (data) => {
    setSubmitState({ status: 'idle', message: '', mode: '' });
    try {
      const result = await submitBusinessInquiry({ ...data, sourcePage });
      setSubmitState({
        status: 'success',
        message: result.message,
        mode: result.mode,
      });
      reset();
    } catch (error) {
      setSubmitState({
        status: 'error',
        message: error.message || 'Unable to submit inquiry at this moment.',
        mode: '',
      });
    }
  };

  const inputBase =
    'mt-1.5 w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm text-brand-navy placeholder:text-slate-400 transition-colors focus:border-brand-violet focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-violet/15';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label htmlFor={`${sourcePage}-fullName`} className="block text-xs font-semibold uppercase tracking-wider text-brand-navy">
            Full Name *
          </label>
          <input
            id={`${sourcePage}-fullName`}
            type="text"
            placeholder="Your full name"
            className={inputBase}
            {...register('fullName', {
              required: 'Full name is required.',
              minLength: { value: 2, message: 'Enter at least 2 characters.' },
            })}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-rose-600">{errors.fullName.message}</p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor={`${sourcePage}-companyName`} className="block text-xs font-semibold uppercase tracking-wider text-brand-navy">
            Company Name *
          </label>
          <input
            id={`${sourcePage}-companyName`}
            type="text"
            placeholder="Store, distributor, or NBFC name"
            className={inputBase}
            {...register('companyName', {
              required: 'Company name is required.',
              minLength: { value: 2, message: 'Enter a valid company name.' },
            })}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-rose-600">{errors.companyName.message}</p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label htmlFor={`${sourcePage}-businessEmail`} className="block text-xs font-semibold uppercase tracking-wider text-brand-navy">
            Business Email *
          </label>
          <input
            id={`${sourcePage}-businessEmail`}
            type="email"
            placeholder="name@company.com"
            className={inputBase}
            {...register('businessEmail', {
              required: 'Business email is required.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address.',
              },
            })}
          />
          {errors.businessEmail && (
            <p className="mt-1 text-xs text-rose-600">{errors.businessEmail.message}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor={`${sourcePage}-phoneNumber`} className="block text-xs font-semibold uppercase tracking-wider text-brand-navy">
            Phone Number *
          </label>
          <input
            id={`${sourcePage}-phoneNumber`}
            type="tel"
            placeholder="+91 98XXXXXXXX"
            className={inputBase}
            {...register('phoneNumber', {
              required: 'Phone number is required.',
              pattern: {
                value: /^[0-9+\-\s()]{8,18}$/,
                message: 'Enter a valid phone number.',
              },
            })}
          />
          {errors.phoneNumber && (
            <p className="mt-1 text-xs text-rose-600">{errors.phoneNumber.message}</p>
          )}
        </div>

        {/* Business Type */}
        <div>
          <label htmlFor={`${sourcePage}-businessType`} className="block text-xs font-semibold uppercase tracking-wider text-brand-navy">
            Business Type *
          </label>
          <select
            id={`${sourcePage}-businessType`}
            className={inputBase}
            {...register('businessType', { required: 'Select your business type.' })}
          >
            <option value="">Select partner category</option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.businessType && (
            <p className="mt-1 text-xs text-rose-600">{errors.businessType.message}</p>
          )}
        </div>

        {/* City and State */}
        <div>
          <label htmlFor={`${sourcePage}-cityState`} className="block text-xs font-semibold uppercase tracking-wider text-brand-navy">
            City and State *
          </label>
          <input
            id={`${sourcePage}-cityState`}
            type="text"
            placeholder="e.g., Pune, Maharashtra"
            className={inputBase}
            {...register('cityState', { required: 'City and state are required.' })}
          />
          {errors.cityState && (
            <p className="mt-1 text-xs text-rose-600">{errors.cityState.message}</p>
          )}
        </div>
      </div>

      {/* Estimated Device Volume */}
      <div>
        <label htmlFor={`${sourcePage}-estimatedVolume`} className="block text-xs font-semibold uppercase tracking-wider text-brand-navy">
          Estimated Device Volume *
        </label>
        <select
          id={`${sourcePage}-estimatedVolume`}
          className={inputBase}
          {...register('estimatedVolume', { required: 'Select estimated monthly device volume.' })}
        >
          <option value="">Select monthly financed device volume</option>
          {VOLUME_BANDS.map((band) => (
            <option key={band} value={band}>
              {band}
            </option>
          ))}
        </select>
        {errors.estimatedVolume && (
          <p className="mt-1 text-xs text-rose-600">{errors.estimatedVolume.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor={`${sourcePage}-message`} className="block text-xs font-semibold uppercase tracking-wider text-brand-navy">
          Message *
        </label>
        <textarea
          id={`${sourcePage}-message`}
          rows={4}
          placeholder="Tell us about your retail stores, distributor territory, or financing workflow goals..."
          className={inputBase}
          {...register('message', {
            required: 'Please share a brief overview of your requirements.',
            minLength: { value: 10, message: 'Please enter at least 10 characters.' },
          })}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-rose-600">{errors.message.message}</p>
        )}
      </div>

      {/* Submission Feedback */}
      {submitState.status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <div className="font-semibold">
              {submitState.mode === 'preview' ? 'Inquiry Validated (Preview Mode)' : 'Inquiry Submitted'}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-emerald-800">{submitState.message}</p>
          </div>
        </div>
      )}

      {submitState.status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <div>
            <div className="font-semibold">Submission Error</div>
            <p className="mt-1 text-xs leading-relaxed text-rose-800">{submitState.message}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {submitLabel}
          </>
        )}
      </button>
    </form>
  );
}
