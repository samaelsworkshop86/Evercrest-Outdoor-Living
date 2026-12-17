import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { FULL_SERVICES_PAGE } from '../data/services';

interface ContactFormProps {
  initialService?: string | null;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  propertyAddress: string;
  requestedService: string;
  approximateBudget: string;
  preferredContactMethod: 'Email' | 'Phone Call' | 'Text Message';
  projectDescription: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  propertyAddress?: string;
  requestedService?: string;
  projectDescription?: string;
  photo?: string;
}

const SERVICE_OPTIONS = [
  ...FULL_SERVICES_PAGE.map((s) => s.title),
  'Comprehensive Property Master Plan',
];

const BUDGET_OPTIONS = [
  'Under $10,000 (Targeted Refresh)',
  '$10,000 – $25,000 (Garden or Lawn Renovation)',
  '$25,000 – $60,000 (Patio, Stonework & Planting)',
  '$60,000 – $120,000+ (Full Outdoor Living Estate)',
  'Unsure — Request Guidance During Walkthrough',
];

export function ContactForm({ initialService }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    propertyAddress: '',
    requestedService: '',
    approximateBudget: BUDGET_OPTIONS[2],
    preferredContactMethod: 'Email',
    projectDescription: '',
  });

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<FormValues | null>(null);

  useEffect(() => {
    if (initialService) {
      const matched =
        SERVICE_OPTIONS.find((opt) =>
          opt.toLowerCase().includes(initialService.toLowerCase())
        ) ?? initialService;
      setValues((prev) => ({ ...prev, requestedService: matched }));
    }
  }, [initialService]);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number (at least 7 digits).';
    }
    if (values.propertyAddress.trim().length < 5) {
      nextErrors.propertyAddress = 'Please enter a property street address or neighborhood.';
    }
    if (!values.requestedService.trim()) {
      nextErrors.requestedService = 'Please select a primary service.';
    }
    if (values.projectDescription.trim().length < 15) {
      nextErrors.projectDescription =
        'Please share at least a brief description of your outdoor goals (15+ characters).';
    }
    return nextErrors;
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, photo: 'Please select a valid image file (JPG, PNG, or WebP).' }));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, photo: 'Image must be smaller than 10 MB.' }));
      return;
    }

    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setErrors((prev) => ({ ...prev, photo: undefined }));
    setPhotoFile(file);
    setPhotoPreviewUrl(URL.createObjectURL(file));
  };

  const clearPhoto = () => {
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setPhotoFile(null);
    setPhotoPreviewUrl(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedRecord({ ...values });
    }, 500);
  };

  const handleResetDemo = () => {
    setSubmittedRecord(null);
    setValues({
      fullName: '',
      email: '',
      phone: '',
      propertyAddress: '',
      requestedService: '',
      approximateBudget: BUDGET_OPTIONS[2],
      preferredContactMethod: 'Email',
      projectDescription: '',
    });
    clearPhoto();
    setErrors({});
  };

  if (submittedRecord) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-[#203D31]/25 rounded-[4px] p-7 sm:p-10 space-y-6 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-[#203D31] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#203D31] font-semibold">
              Demonstration Preview Mode · Not Transmitted
            </p>
            <h3 className="font-serif text-3xl text-[#142B23] mt-1">
              Estimate Request Validated Locally
            </h3>
          </div>
        </div>

        <div className="bg-[#F6F4ED] border border-[#B99A63]/40 rounded-[3px] p-4 text-sm text-[#242824] leading-relaxed">
          <strong>Important Demonstration Notice:</strong> No live server or email backend is connected to this static showcase, so your inquiry was <strong>not delivered</strong> externally. In production, this validated payload is ready to connect to your CRM, Formspree, or API endpoint.
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-2">
          <div>
            <dt className="text-[#242824]/65">Name</dt>
            <dd className="font-semibold text-[#142B23]">{submittedRecord.fullName}</dd>
          </div>
          <div>
            <dt className="text-[#242824]/65">Preferred Contact ({submittedRecord.preferredContactMethod})</dt>
            <dd className="font-semibold text-[#142B23]">
              {submittedRecord.email} · {submittedRecord.phone}
            </dd>
          </div>
          <div>
            <dt className="text-[#242824]/65">Requested Service</dt>
            <dd className="font-semibold text-[#142B23]">{submittedRecord.requestedService}</dd>
          </div>
          <div>
            <dt className="text-[#242824]/65">Approximate Budget</dt>
            <dd className="font-semibold text-[#142B23]">{submittedRecord.approximateBudget}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[#242824]/65">Property Address</dt>
            <dd className="font-semibold text-[#142B23]">{submittedRecord.propertyAddress}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[#242824]/65">Project Notes</dt>
            <dd className="text-[#242824] mt-0.5">{submittedRecord.projectDescription}</dd>
          </div>
          {photoFile && (
            <div className="sm:col-span-2">
              <dt className="text-[#242824]/65">Attached Site Photo (Local Browser Only)</dt>
              <dd className="font-medium text-[#142B23]">{photoFile.name}</dd>
            </div>
          )}
        </dl>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleResetDemo}
            className="min-h-[46px] px-6 py-3 bg-[#142B23] hover:bg-[#203D31] text-white text-sm font-semibold rounded-[3px] transition-colors"
          >
            Test Another Demonstration Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#242824]/12 rounded-[4px] p-6 sm:p-9 space-y-6 shadow-sm"
    >
      <div className="bg-[#F6F4ED] border border-[#203D31]/15 rounded-[3px] px-4 py-3 text-sm text-[#242824]/85">
        <strong>Demo Submission Notice:</strong> This form performs real client-side validation and photo previewing, then displays a local demonstration summary ready for future backend integration.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="est-fullName" className="block text-sm font-semibold text-[#142B23] mb-1.5">
            Full Name <span className="text-[#B99A63]">*</span>
          </label>
          <input
            id="est-fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => {
              setValues({ ...values, fullName: e.target.value });
              if (errors.fullName) setErrors({ ...errors, fullName: undefined });
            }}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'err-fullName' : undefined}
            placeholder="Alex Morgan"
            className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#F6F4ED]/50 border border-[#242824]/20 rounded-[3px] text-[#242824] focus:border-[#142B23] focus:bg-white transition-colors"
          />
          {errors.fullName && (
            <p id="err-fullName" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="est-email" className="block text-sm font-semibold text-[#142B23] mb-1.5">
            Email Address <span className="text-[#B99A63]">*</span>
          </label>
          <input
            id="est-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => {
              setValues({ ...values, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            placeholder="name@example.com"
            className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#F6F4ED]/50 border border-[#242824]/20 rounded-[3px] text-[#242824] focus:border-[#142B23] focus:bg-white transition-colors"
          />
          {errors.email && (
            <p id="err-email" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="est-phone" className="block text-sm font-semibold text-[#142B23] mb-1.5">
            Phone Number <span className="text-[#B99A63]">*</span>
          </label>
          <input
            id="est-phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => {
              setValues({ ...values, phone: e.target.value });
              if (errors.phone) setErrors({ ...errors, phone: undefined });
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            placeholder="(555) 010-2400"
            className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#F6F4ED]/50 border border-[#242824]/20 rounded-[3px] text-[#242824] focus:border-[#142B23] focus:bg-white transition-colors"
          />
          {errors.phone && (
            <p id="err-phone" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="est-address" className="block text-sm font-semibold text-[#142B23] mb-1.5">
            Property Address <span className="text-[#B99A63]">*</span>
          </label>
          <input
            id="est-address"
            type="text"
            autoComplete="street-address"
            value={values.propertyAddress}
            onChange={(e) => {
              setValues({ ...values, propertyAddress: e.target.value });
              if (errors.propertyAddress) setErrors({ ...errors, propertyAddress: undefined });
            }}
            aria-invalid={Boolean(errors.propertyAddress)}
            aria-describedby={errors.propertyAddress ? 'err-address' : undefined}
            placeholder="124 Maple Ridge Rd (Demo)"
            className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#F6F4ED]/50 border border-[#242824]/20 rounded-[3px] text-[#242824] focus:border-[#142B23] focus:bg-white transition-colors"
          />
          {errors.propertyAddress && (
            <p id="err-address" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.propertyAddress}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="est-service" className="block text-sm font-semibold text-[#142B23] mb-1.5">
            Requested Service <span className="text-[#B99A63]">*</span>
          </label>
          <select
            id="est-service"
            value={values.requestedService}
            onChange={(e) => {
              setValues({ ...values, requestedService: e.target.value });
              if (errors.requestedService) setErrors({ ...errors, requestedService: undefined });
            }}
            aria-invalid={Boolean(errors.requestedService)}
            aria-describedby={errors.requestedService ? 'err-service' : undefined}
            className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#F6F4ED]/50 border border-[#242824]/20 rounded-[3px] text-[#242824] focus:border-[#142B23] focus:bg-white transition-colors"
          >
            <option value="">Select a primary service...</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.requestedService && (
            <p id="err-service" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.requestedService}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="est-budget" className="block text-sm font-semibold text-[#142B23] mb-1.5">
            Approximate Budget
          </label>
          <select
            id="est-budget"
            value={values.approximateBudget}
            onChange={(e) => setValues({ ...values, approximateBudget: e.target.value })}
            className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#F6F4ED]/50 border border-[#242824]/20 rounded-[3px] text-[#242824] focus:border-[#142B23] focus:bg-white transition-colors"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="block text-sm font-semibold text-[#142B23] mb-2">
          Preferred Contact Method
        </legend>
        <div className="flex flex-wrap gap-3">
          {(['Email', 'Phone Call', 'Text Message'] as const).map((method) => {
            const active = values.preferredContactMethod === method;
            return (
              <label
                key={method}
                className={`min-h-[44px] inline-flex items-center gap-2.5 px-4 py-2 rounded-[3px] border cursor-pointer text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#142B23] text-white border-[#142B23]'
                    : 'bg-[#F6F4ED]/50 text-[#242824] border-[#242824]/20 hover:border-[#203D31]'
                }`}
              >
                <input
                  type="radio"
                  name="preferredContactMethod"
                  value={method}
                  checked={active}
                  onChange={() => setValues({ ...values, preferredContactMethod: method })}
                  className="sr-only"
                />
                <span>{method}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="est-description" className="block text-sm font-semibold text-[#142B23] mb-1.5">
          Project Description &amp; Property Goals <span className="text-[#B99A63]">*</span>
        </label>
        <textarea
          id="est-description"
          rows={4}
          value={values.projectDescription}
          onChange={(e) => {
            setValues({ ...values, projectDescription: e.target.value });
            if (errors.projectDescription) setErrors({ ...errors, projectDescription: undefined });
          }}
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={errors.projectDescription ? 'err-description' : undefined}
          placeholder="Describe your yard conditions, desired patio or garden elements, slope/drainage notes, and preferred timeline..."
          className="w-full px-3.5 py-3 bg-[#F6F4ED]/50 border border-[#242824]/20 rounded-[3px] text-[#242824] focus:border-[#142B23] focus:bg-white transition-colors"
        />
        {errors.projectDescription && (
          <p id="err-description" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.projectDescription}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="est-photo" className="block text-sm font-semibold text-[#142B23] mb-1.5">
          Optional Site Photo Attachment
        </label>
        {!photoPreviewUrl ? (
          <label
            htmlFor="est-photo"
            className="flex items-center justify-center gap-3 px-4 py-5 border border-dashed border-[#242824]/30 rounded-[3px] bg-[#F6F4ED]/40 hover:bg-[#F6F4ED] cursor-pointer transition-colors text-sm text-[#242824]/85"
          >
            <ImagePlus className="w-5 h-5 text-[#203D31]" aria-hidden="true" />
            <span>Attach a photo of your current yard or inspiration reference (local preview only)</span>
            <input
              id="est-photo"
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="sr-only"
            />
          </label>
        ) : (
          <div className="flex items-center justify-between gap-4 p-3 border border-[#242824]/15 rounded-[3px] bg-[#F6F4ED]/60">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={photoPreviewUrl}
                alt="Selected property upload preview"
                className="w-16 h-12 object-cover rounded-[2px] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#142B23] truncate">{photoFile?.name}</p>
                <p className="text-xs text-[#242824]/70">Stays locally in browser for demo preview</p>
              </div>
            </div>
            <button
              type="button"
              onClick={clearPhoto}
              aria-label="Remove attached photo"
              className="min-h-[40px] px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 rounded-[3px] transition-colors shrink-0"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Remove</span>
            </button>
          </div>
        )}
        {errors.photo && (
          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.photo}</span>
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#B99A63] hover:bg-[#c8aa74] disabled:opacity-70 text-[#142B23] font-semibold text-[0.9375rem] rounded-[3px] transition-colors"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          <span>{isSubmitting ? 'Validating Demo Request...' : 'Request Your Free Estimate (Demo)'}</span>
        </button>
      </div>
    </form>
  );
}
