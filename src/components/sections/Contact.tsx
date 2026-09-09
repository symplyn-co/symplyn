import { useEffect, useRef, useState, type FormEvent, type ChangeEvent } from 'react';
import Reveal from '@/components/ui/Reveal';
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';
import { Mail, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import PhoneInput from 'react-phone-number-input';
import type { Value } from 'react-phone-number-input';
import CustomSelect from '@/components/ui/CustomSelect';
import DatePicker from 'react-datepicker';

const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'V7bGvnNGX0krGo7ql';
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_74fw2mo';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_5ojfi5r';

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

const INDUSTRIES = ['Retail & Ecommerce', 'Healthcare', 'Education', 'Finance', 'Real Estate', 'Hospitality', 'Manufacturing', 'Other'];
const PROJECT_TYPES = ['Website', 'Web Application', 'Mobile App', 'ERP / CRM System', 'UI/UX Design', 'AI Solution', 'Not sure yet'];
const BUDGETS = ['Under $1,000', '$1,000 – $3,000', '$3,000 – $7,000', '$7,000 – $15,000', '$15,000+'];
const TIMELINES = ['ASAP', '2–4 weeks', '1–2 months', '3+ months', 'Flexible'];

const industryOptions = INDUSTRIES.map((i) => ({
  value: i,
  label: i,
}));

const projectTypeOptions = PROJECT_TYPES.map((i) => ({
  value: i,
  label: i,
}));

const budgetOptions = BUDGETS.map((i) => ({
  value: i,
  label: i,
}));

const timelineOptions = TIMELINES.map((i) => ({
  value: i,
  label: i,
}));

type GeneralValues = { name: string; email: string; subject: string; message: string };
type DiscoveryValues = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  projectType: string;
  budget: string;
  timeline: string;
  meetingDate: Date | null;
  meetingTime: Date | null;
  goals: string;
  features: string;
  technical: string;
  notes: string;
};

const emptyDiscovery: DiscoveryValues = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  industry: '',
  projectType: '',
  budget: '',
  timeline: '',
  meetingDate: null,
  meetingTime: null,
  goals: '',
  features: '',
  technical: '',
  notes: '',
};

export default function Contact() {
  const [tab, setTab] = useState<'general' | 'discovery'>('general');

  const generalFormRef = useRef<HTMLFormElement>(null);
  const [generalValues, setGeneralValues] = useState<GeneralValues>({ name: '', email: '', subject: '', message: '' });
  const [generalEmailError, setGeneralEmailError] = useState(false);
  const [generalSending, setGeneralSending] = useState(false);

  const discoveryFormRef = useRef<HTMLFormElement>(null);
  const [discoveryValues, setDiscoveryValues] = useState<DiscoveryValues>(emptyDiscovery);
  const [discoveryEmailError, setDiscoveryEmailError] = useState(false);
  const [discoverySending, setDiscoverySending] = useState(false);

  useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);

  const generalFilled = Object.values(generalValues).every((v) => v.trim() !== '');
  const canSubmitGeneral = generalFilled && isValidEmail(generalValues.email) && !generalSending;

  const discoveryRequiredFilled = (
  ['fullName', 'email', 'projectType', 'goals'] as const
).every((key) => discoveryValues[key].trim() !== '');
  const canSubmitDiscovery = discoveryRequiredFilled && isValidEmail(discoveryValues.email) && !discoverySending;

  const handleGeneralChange =
    (field: keyof GeneralValues) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setGeneralValues((v) => ({ ...v, [field]: e.target.value }));
    };

  const handleDiscoveryChange =
    (field: keyof DiscoveryValues) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setDiscoveryValues((v) => ({ ...v, [field]: e.target.value }));
    };

  const handleGeneralSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(generalValues.email)) {
      setGeneralEmailError(true);
      return;
    }
    if (!generalFormRef.current) return;

    setGeneralSending(true);
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, generalFormRef.current);
      await Swal.fire({
        title: 'Message Sent.',
        text: "I'll get back to you soon.",
        icon: 'success',
        confirmButtonText: 'Got it',
        background: '#FAF9F6',
        color: '#1A1A1A',
        confirmButtonColor: '#5b5ef4',
        backdrop: 'rgba(0,0,0,0.5)',
      });
      setGeneralValues({ name: '', email: '', subject: '', message: '' });
      setGeneralEmailError(false);
    } catch (err) {
      console.error(err);
      await Swal.fire({ title: 'Failed', text: 'Try again.', icon: 'error', confirmButtonColor: '#5b5ef4' });
    } finally {
      setGeneralSending(false);
    }
  };

  const handleDiscoverySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(discoveryValues.email)) {
      setDiscoveryEmailError(true);
      return;
    }
    if (!discoveryFormRef.current) return;

    setDiscoverySending(true);
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, discoveryFormRef.current);
      await Swal.fire({
        title: 'Request Received.',
        text: "Thanks for the details -I'll follow up to confirm the meeting and next steps.",
        icon: 'success',
        confirmButtonText: 'Got it',
        background: '#FAF9F6',
        color: '#1A1A1A',
        confirmButtonColor: '#5b5ef4',
        backdrop: 'rgba(0,0,0,0.5)',
      });
      setDiscoveryValues(emptyDiscovery);
      setDiscoveryEmailError(false);
    } catch (err) {
      console.error(err);
      await Swal.fire({ title: 'Failed', text: 'Try again.', icon: 'error', confirmButtonColor: '#5b5ef4' });
    } finally {
      setDiscoverySending(false);
    }
  };

  const discoveryMessage = [
    `Company: ${discoveryValues.company || '-'}`,
    `Phone: ${discoveryValues.phone || '-'}`,
    `Industry: ${discoveryValues.industry || '-'}`,
    `Project Type: ${discoveryValues.projectType || '-'}`,
    `Budget: ${discoveryValues.budget || '-'}`,
    `Timeline: ${discoveryValues.timeline || '-'}`,
    `Preferred Meeting: ${discoveryValues.meetingDate || '-'} ${discoveryValues.meetingTime || ''}`.trim(),
    '',
    `Project Goals:\n${discoveryValues.goals || '-'}`,
    '',
    `Required Features:\n${discoveryValues.features || '-'}`,
    '',
    `Technical Requirements:\n${discoveryValues.technical || '-'}`,
    '',
    `Additional Notes:\n${discoveryValues.notes || '-'}`,
  ].join('\n');

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <Reveal className="section-label">Get In Touch</Reveal>
        <Reveal as="h2" className="section-title">
          Contact
        </Reveal>

        

        <div className="contact-grid">
          <Reveal from="left" className="contact-left">
            <p className="body-text">
              {tab === 'general'
                ? 'Have a quick question or just want to say hello? Reach out through any channel -I respond fast and take every message seriously.'
                : "Ready to build something real? Share the details below and we'll set up a discovery call to map out scope, timeline, and next steps."}
            </p>
            <div className="contact-channels">
              <a href="mailto:parvmer32@gmail.com" className="channel-item">
                <div className="channel-icon">
                  <Mail size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="channel-label">Email</span>
                  <span className="channel-value">parvmer32@gmail.com</span>
                </div>
              </a>
              <a href="https://wa.me/919429576276" target="_blank" rel="noopener" className="channel-item">
                <div className="channel-icon">
                  <WhatsAppIcon />
                </div>
                <div>
                  <span className="channel-label">WhatsApp</span>
                  <span className="channel-value">+91 94295 76276</span>
                </div>
              </a>
              <a href="https://github.com/Parvmer26" target="_blank" rel="noopener" className="channel-item">
                <div className="channel-icon">
                  <GithubIcon />
                </div>
                <div>
                  <span className="channel-label">GitHub</span>
                  <span className="channel-value">github.com/Parvmer26</span>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/parvmer26" target="_blank" rel="noopener" className="channel-item">
                <div className="channel-icon">
                  <LinkedinIcon />
                </div>
                <div>
                  <span className="channel-label">LinkedIn</span>
                  <span className="channel-value">linkedin.com/in/parvmer26</span>
                </div>
              </a>
              <a href="https://parv-portfolio.symplyn.in/" target="_blank" rel="noopener" className="channel-item">
                <div className="channel-icon">
                  <Globe size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="channel-label">Portfolio</span>
                  <span className="channel-value">parv-portfolio.symplyn.in</span>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal from="right" className="contact-right">
            <Reveal className="contact-tabs" role="tablist" aria-label="Contact options">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'general'}
            className={`contact-tab${tab === 'general' ? ' active' : ''}`}
            onClick={() => setTab('general')}
          >
            General Inquiry
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'discovery'}
            className={`contact-tab${tab === 'discovery' ? ' active' : ''}`}
            onClick={() => setTab('discovery')}
          >
            Start Your Project
          </button>
        </Reveal>
            {tab === 'general' ? (
              <form ref={generalFormRef} className="contact-form" noValidate onSubmit={handleGeneralSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="from_name"
                      placeholder="Your name"
                      required
                      value={generalValues.name}
                      onChange={handleGeneralChange('name')}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="from_email"
                      placeholder="your@email.com"
                      required
                      className={generalEmailError ? 'input-error' : ''}
                      value={generalValues.email}
                      onChange={handleGeneralChange('email')}
                      onBlur={() =>
                        setGeneralEmailError(generalValues.email.trim() !== '' && !isValidEmail(generalValues.email))
                      }
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="What's this about?"
                    required
                    value={generalValues.subject}
                    onChange={handleGeneralChange('subject')}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    required
                    value={generalValues.message}
                    onChange={handleGeneralChange('message')}
                  />
                </div>
                <button type="submit" className="btn btn-primary form-submit" disabled={!canSubmitGeneral}>
                  <span className="btn-text">{generalSending ? 'Sending...' : 'Send an Email'}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </form>
            ) : (
              <form
                ref={discoveryFormRef}
                className="contact-form discovery-form"
                noValidate
                onSubmit={handleDiscoverySubmit}
              >
                <input type="hidden" name="from_name" value={discoveryValues.fullName} readOnly />
                <input type="hidden" name="from_email" value={discoveryValues.email} readOnly />
                <input type="hidden" name="subject" value={`Project Discovery -${discoveryValues.fullName || 'New Lead'}`} readOnly />
                <input type="hidden" name="message" value={discoveryMessage} readOnly />

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="d-name">Full Name</label>
                    <input
                      type="text"
                      id="d-name"
                      placeholder="Your full name"
                      required
                      value={discoveryValues.fullName}
                      onChange={handleDiscoveryChange('fullName')}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="d-email">Email</label>
                    <input
                      type="email"
                      id="d-email"
                      placeholder="your@email.com"
                      required
                      className={discoveryEmailError ? 'input-error' : ''}
                      value={discoveryValues.email}
                      onChange={handleDiscoveryChange('email')}
                      onBlur={() =>
                        setDiscoveryEmailError(discoveryValues.email.trim() !== '' && !isValidEmail(discoveryValues.email))
                      }
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="d-phone">Phone</label>
                    <PhoneInput
  international
  defaultCountry="IN"
  value={discoveryValues.phone}
  onChange={(value) =>
    setDiscoveryValues((prev) => ({
      ...prev,
      phone: value ?? '',
    }))
  }
/>
                  </div>
                  <div className="form-group">
                    <label htmlFor="d-company">Company</label>
                    <input
                      type="text"
                      id="d-company"
                      placeholder="Company name"
                      value={discoveryValues.company}
                      onChange={handleDiscoveryChange('company')}
                    />
                  </div>
                </div>

                <div className="form-row-3">
                  <div className="form-group">
                    <label htmlFor="d-industry">Industry</label>
                    <CustomSelect
  options={industryOptions}
  value={discoveryValues.industry}
  placeholder="Select industry"
  onChange={(value) =>
    setDiscoveryValues((prev) => ({
      ...prev,
      industry: value,
    }))
  }
/>
                  </div>
                  <div className="form-group">
                    <label htmlFor="d-type">Project Type</label>
                    <CustomSelect
  options={projectTypeOptions}
  value={discoveryValues.projectType}
  placeholder="Select type"
  onChange={(value) =>
    setDiscoveryValues((prev) => ({
      ...prev,
      projectType: value,
    }))
  }
/>
                  </div>
                  <div className="form-group">
                    <label htmlFor="d-budget">Budget</label>
                    <CustomSelect
  options={budgetOptions}
  value={discoveryValues.budget}
  placeholder="Select budget"
  onChange={(value) =>
    setDiscoveryValues((prev) => ({
      ...prev,
      budget: value,
    }))
  }
/>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="d-timeline">Timeline</label>
                    <CustomSelect
  options={timelineOptions}
  value={discoveryValues.timeline}
  placeholder="Select timeline"
  onChange={(value) =>
    setDiscoveryValues((prev) => ({
      ...prev,
      timeline: value,
    }))
  }
/>
                  </div>
                  <div className="form-group" />
                </div>

                <div className="form-row">
  <div className="form-group">
    <label htmlFor="d-date">Meeting Date</label>

    <DatePicker
      id="d-date"
      selected={discoveryValues.meetingDate}
      onChange={(date: Date | null) =>
        setDiscoveryValues((prev) => ({
          ...prev,
          meetingDate: date,
        }))
      }
      minDate={new Date()}
      dateFormat="dd-MM-yyyy"
      placeholderText="Select meeting date"
      className="react-datepicker-input"
    />
  </div>

  <div className="form-group">
    <label htmlFor="d-time">Meeting Time</label>

    <DatePicker
      id="d-time"
      selected={discoveryValues.meetingTime}
      onChange={(date: Date | null) =>
        setDiscoveryValues((prev) => ({
          ...prev,
          meetingTime: date,
        }))
      }
      showTimeSelect
      showTimeSelectOnly
      timeIntervals={30}
      timeCaption="Time"
      dateFormat="h:mm aa"
      placeholderText="Select meeting time"
      className="react-datepicker-input"
    />
  </div>
</div>

                <div className="form-group">
                  <label htmlFor="d-goals">Project Goals</label>
                  <textarea
                    id="d-goals"
                    rows={3}
                    className="discovery-notes"
                    placeholder="What are you trying to achieve with this project?"
                    required
                    value={discoveryValues.goals}
                    onChange={handleDiscoveryChange('goals')}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="d-features">Required Features</label>
                  <textarea
                    id="d-features"
                    rows={3}
                    className="discovery-notes"
                    placeholder="Any specific features or functionality you need?"
                    value={discoveryValues.features}
                    onChange={handleDiscoveryChange('features')}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="d-technical">Technical Requirements</label>
                  <textarea
                    id="d-technical"
                    rows={3}
                    className="discovery-notes"
                    placeholder="Preferred tech stack, integrations, or existing systems"
                    value={discoveryValues.technical}
                    onChange={handleDiscoveryChange('technical')}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="d-notes">Additional Notes</label>
                  <textarea
                    id="d-notes"
                    rows={3}
                    className="discovery-notes"
                    placeholder="Anything else we should know?"
                    value={discoveryValues.notes}
                    onChange={handleDiscoveryChange('notes')}
                  />
                </div>

                <button type="submit" className="btn btn-primary form-submit" disabled={!canSubmitDiscovery}>
                  <span className="btn-text">{discoverySending ? 'Sending...' : 'Submit Project Discovery'}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
