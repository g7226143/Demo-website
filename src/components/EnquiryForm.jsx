import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { getWhatsAppUrl, siteData } from '../data/siteData';
import SectionHeading from './SectionHeading';
import MagneticButton from './MagneticButton';
import './EnquiryForm.css';

const INITIAL_FORM = {
  studentName: '',
  guardianName: '',
  mobile: '',
  course: siteData.courses[0]?.title || 'JEE Preparation',
  message: ''
};

function normalizeMobile(raw) {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

function validateForm(values) {
  const errors = {};
  if (!values.studentName.trim() || values.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s full name (at least 2 characters).';
  }
  if (!values.guardianName.trim() || values.guardianName.trim().length < 2) {
    errors.guardianName = 'Please enter a parent or guardian name.';
  }
  const cleanPhone = normalizeMobile(values.mobile);
  if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!values.course) {
    errors.course = 'Please select an interested program.';
  }
  return errors;
}

// Configurable integration hook: connect a Formspree URL, EmailJS handler, or REST endpoint via siteData.contact.formEndpoint.
async function submitEnquiry(payload) {
  const endpoint = siteData.contact.formEndpoint;
  if (!endpoint) {
    return { deliveredLive: false };
  }
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    throw new Error('Could not submit enquiry to configured endpoint.');
  }
  return { deliveredLive: true };
}

export function EnquiryForm({ selectedCourse, focusTrigger }) {
  const studentInputRef = useRef(null);
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null);
  const [networkError, setNetworkError] = useState('');

  useEffect(() => {
    if (selectedCourse) {
      setValues((prev) => ({ ...prev, course: selectedCourse }));
    }
  }, [selectedCourse]);

  useEffect(() => {
    if (focusTrigger > 0) {
      const timer = window.setTimeout(() => {
        studentInputRef.current?.focus({ preventScroll: true });
      }, 420);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [focusTrigger]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) {
      const nextErrors = validateForm(next);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] || '' }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] || '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNetworkError('');
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({
      studentName: true,
      guardianName: true,
      mobile: true,
      course: true,
      message: true
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        studentName: values.studentName.trim(),
        guardianName: values.guardianName.trim(),
        mobile: normalizeMobile(values.mobile),
        course: values.course,
        message: values.message.trim(),
        submittedAt: new Date().toISOString()
      };
      const result = await submitEnquiry(payload);
      setSubmitState({ deliveredLive: result.deliveredLive, snapshot: payload });
    } catch (err) {
      setNetworkError(err.message || 'Something went wrong while sending your enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues({ ...INITIAL_FORM, course: selectedCourse || INITIAL_FORM.course });
    setErrors({});
    setTouched({});
    setNetworkError('');
    setSubmitState(null);
  };

  const buildPrefilledWhatsAppUrl = () => {
    const snap = submitState?.snapshot || values;
    const msg = [
      `Hello ${siteData.brand.name} team,`,
      `Student Name: ${snap.studentName || '(Not entered)'}`,
      `Parent/Guardian: ${snap.guardianName || '(Not entered)'}`,
      `Mobile: ${snap.mobile || '(Not entered)'}`,
      `Interested Course: ${snap.course}`,
      snap.message ? `Message: ${snap.message}` : ''
    ]
      .filter(Boolean)
      .join('\n');
    return getWhatsAppUrl(msg);
  };

  return (
    <section id="contact" className="section section--vellum enquiry-section">
      <div className="container">
        <div className="enquiry-layout">
          {/* Left Column: Institute Contact Ledger */}
          <div className="enquiry-info">
            <SectionHeading
              eyebrow="Admissions Desk"
              title="Begin a Conversation With Our Mentors."
              italicWord="Our Mentors."
              subtitle="Share your target examination and grade level. Our academic counsellors respond thoughtfully with batch clarity and zero pressure."
            />

            <div className="enquiry-details-ledger">
              <div className="enquiry-detail-row">
                <span className="enquiry-detail-icon" aria-hidden="true">
                  <Phone size={16} />
                </span>
                <div>
                  <div className="enquiry-detail-label">Admissions Desk</div>
                  <a href={siteData.contact.phoneHref} className="enquiry-detail-value">
                    {siteData.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="enquiry-detail-row">
                <span className="enquiry-detail-icon" aria-hidden="true">
                  <Mail size={16} />
                </span>
                <div>
                  <div className="enquiry-detail-label">Email (Demo Placeholder)</div>
                  <a href={`mailto:${siteData.contact.email}`} className="enquiry-detail-value">
                    {siteData.contact.email}
                  </a>
                </div>
              </div>

              <div className="enquiry-detail-row">
                <span className="enquiry-detail-icon" aria-hidden="true">
                  <MapPin size={16} />
                </span>
                <div>
                  <div className="enquiry-detail-label">Campus Location</div>
                  <p className="enquiry-detail-value">{siteData.contact.address}</p>
                </div>
              </div>

              <div className="enquiry-detail-row">
                <span className="enquiry-detail-icon" aria-hidden="true">
                  <Clock size={16} />
                </span>
                <div>
                  <div className="enquiry-detail-label">Counselling Hours</div>
                  <p className="enquiry-detail-value">{siteData.contact.timings}</p>
                </div>
              </div>

              <div className="enquiry-whatsapp-box">
                <p>Prefer direct conversation via WhatsApp?</p>
                <a
                  href={buildPrefilledWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated Ivory Paper Enquiry Card */}
          <div className="enquiry-form-card">
            {submitState ? (
              <div className="enquiry-success" role="status" aria-live="polite">
                <div className="enquiry-success__badge">
                  <CheckCircle2 size={34} aria-hidden="true" />
                </div>
                <h3 className="enquiry-success__title">
                  {submitState.deliveredLive
                    ? 'Enquiry Submitted Successfully'
                    : 'Demo Enquiry Validated'}
                </h3>
                <p className="enquiry-success__text">
                  {submitState.deliveredLive ? (
                    <>
                      Thank you, <strong>{submitState.snapshot.studentName}</strong>. Your enquiry for{' '}
                      <strong>{submitState.snapshot.course}</strong> has been transmitted.
                    </>
                  ) : (
                    <>
                      Thank you, <strong>{submitState.snapshot.studentName}</strong>. Validation succeeded for{' '}
                      <strong>{submitState.snapshot.course}</strong>. As this is a frontend showcase without a backend configured, no external request was sent.
                    </>
                  )}
                </p>

                {!submitState.deliveredLive && (
                  <p className="enquiry-success__hint">
                    Integration ready: configure <code>siteData.contact.formEndpoint</code> to connect Formspree, EmailJS, or your API.
                  </p>
                )}

                <div className="enquiry-success__actions">
                  <a
                    href={buildPrefilledWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ink"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button type="button" className="btn enquiry-reset-btn" onClick={handleReset}>
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="enquiry-form">
                <div className="enquiry-form__header">
                  <h3 className="enquiry-form__title">Request Academic Counselling</h3>
                  <span className="demo-disclaimer-pill">Frontend Demo Form</span>
                </div>

                <div className="enquiry-grid-2">
                  <div className={`form-field ${errors.studentName ? 'has-error' : ''}`}>
                    <label htmlFor="studentName" className="form-label">
                      Student Name <span className="form-req">*</span>
                    </label>
                    <div className="form-input-wrap">
                      <input
                        ref={studentInputRef}
                        id="studentName"
                        name="studentName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Aarav Kulkarni"
                        value={values.studentName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.studentName)}
                        aria-describedby={errors.studentName ? 'err-studentName' : undefined}
                        className="form-control"
                      />
                      <span className="form-focus-bar" aria-hidden="true" />
                    </div>
                    {errors.studentName && (
                      <p id="err-studentName" className="form-error" role="alert">
                        <AlertCircle size={13} aria-hidden="true" />
                        <span>{errors.studentName}</span>
                      </p>
                    )}
                  </div>

                  <div className={`form-field ${errors.guardianName ? 'has-error' : ''}`}>
                    <label htmlFor="guardianName" className="form-label">
                      Parent / Guardian Name <span className="form-req">*</span>
                    </label>
                    <div className="form-input-wrap">
                      <input
                        id="guardianName"
                        name="guardianName"
                        type="text"
                        placeholder="e.g. Rajesh Kulkarni"
                        value={values.guardianName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.guardianName)}
                        aria-describedby={errors.guardianName ? 'err-guardianName' : undefined}
                        className="form-control"
                      />
                      <span className="form-focus-bar" aria-hidden="true" />
                    </div>
                    {errors.guardianName && (
                      <p id="err-guardianName" className="form-error" role="alert">
                        <AlertCircle size={13} aria-hidden="true" />
                        <span>{errors.guardianName}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="enquiry-grid-2">
                  <div className={`form-field ${errors.mobile ? 'has-error' : ''}`}>
                    <label htmlFor="mobile" className="form-label">
                      Mobile Number <span className="form-req">*</span>
                    </label>
                    <div className="form-input-wrap">
                      <input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder="10-digit mobile number"
                        value={values.mobile}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.mobile)}
                        aria-describedby={errors.mobile ? 'err-mobile' : undefined}
                        className="form-control"
                      />
                      <span className="form-focus-bar" aria-hidden="true" />
                    </div>
                    {errors.mobile && (
                      <p id="err-mobile" className="form-error" role="alert">
                        <AlertCircle size={13} aria-hidden="true" />
                        <span>{errors.mobile}</span>
                      </p>
                    )}
                  </div>

                  <div className={`form-field ${errors.course ? 'has-error' : ''}`}>
                    <label htmlFor="course" className="form-label">
                      Interested Course <span className="form-req">*</span>
                    </label>
                    <div className="form-input-wrap">
                      <select
                        id="course"
                        name="course"
                        value={values.course}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.course)}
                        className="form-control form-select"
                      >
                        {siteData.courses.map((c) => (
                          <option key={c.id} value={c.title}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                      <span className="form-focus-bar" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="message" className="form-label">
                    Message <span className="form-optional">(Optional)</span>
                  </label>
                  <div className="form-input-wrap">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Current class/grade, target exam year, or preferred batch timing..."
                      value={values.message}
                      onChange={handleChange}
                      className="form-control form-textarea"
                    />
                    <span className="form-focus-bar" aria-hidden="true" />
                  </div>
                </div>

                {networkError && (
                  <p className="form-error" role="alert" style={{ marginBottom: '1rem' }}>
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{networkError}</span>
                  </p>
                )}

                <div className="enquiry-form__footer">
                  <MagneticButton
                    type="submit"
                    className="btn--ink"
                    disabled={submitting}
                  >
                    <span>{submitting ? 'Validating...' : 'Submit Enquiry'}</span>
                    <Send size={15} aria-hidden="true" />
                  </MagneticButton>

                  <a
                    href={buildPrefilledWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="enquiry-wa-inline"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>Or enquire via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EnquiryForm;
