import { useRef, useState } from 'react';
import Character from './Character.component';
import FactList from './FactList.component';
import { EMAIL } from '../data/contact';
import { useCalgaryTime } from '../hooks/useCalgaryTime';
import { usePageTitle } from '../hooks/usePageTitle';

const empty = { projectType: 'general', name: '', email: '', subject: '', message: '' };

const projectTypes = [
  { value: 'general', label: 'General inquiry' },
  { value: 'motion', label: 'Motion graphics project' },
  { value: 'web', label: 'Web development project' },
  { value: 'both', label: 'Motion and web together' },
  { value: 'collab', label: 'Collaboration' },
];

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name', missing: 'Enter your name.' },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email', missing: 'Enter your email so I can reply.' },
  { name: 'subject', label: 'Subject', missing: 'Enter a subject.' },
  { name: 'message', label: 'Your message', multiline: true, missing: 'Write a message.' },
];

const validate = (data) => {
  const errors = {};
  fields.forEach(({ name, missing }) => { if (!data[name].trim()) errors[name] = missing; });
  if (!errors.email && !/^\S+@\S+\.\S+$/.test(data.email.trim())) errors.email = 'Enter a full email address, like name@example.com.';
  return errors;
};

const Contact = () => {
  usePageTitle('Contact');
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);
  const time = useCalgaryTime();
  const formRef = useRef(null);

  const handleChange = ({ target: { name, value } }) => {
    setData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== 'sending') setStatus('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    const found = validate(data);
    setErrors(found);
    const firstInvalid = fields.find(({ name }) => found[name]);
    if (firstInvalid) {
      formRef.current.elements[firstInvalid.name].focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('https://formspree.io/f/xgodnnyk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Form service rejected the message');
      setData(empty);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section className="shell pt-[8svh]">
        <h1 className="statement">Tell me what <span className="inline-face"><Character /></span> <br className="max-md:hidden" />you’re making.</h1>
      </section>

      <section className="shell cols gap-y-12 pt-16 sm:pt-24">
        <div className="md:sticky md:top-28 md:col-span-6 md:self-start md:pr-[6%] md:pt-10">
          <a href={`mailto:${EMAIL}`} className="link inline-flex min-h-11 items-center text-xl font-medium wrap-anywhere lg:text-2xl xl:text-3xl">{EMAIL}</a>
          <button type="button" className="btn mt-3 flex" onClick={copyEmail}><span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span></button>
          <FactList
            className="mt-10"
            rows={[
              ['Available for', 'Freelance and full‑time work'],
              ['Reply time', 'Usually within 24 hours'],
              ['Calgary, AB', `${time} right now`],
            ]}
          />
        </div>
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="panel space-y-6 p-5 sm:p-10 md:col-span-6">
          <h2 className="title">Send a message</h2>

          <div>
            <label htmlFor="projectType" className="mb-2 block font-medium">What brings you here?</label>
            <select id="projectType" name="projectType" value={data.projectType} onChange={handleChange} className="input">
              {projectTypes.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}
            </select>
          </div>

          {fields.map(({ name, label, multiline, type = 'text', autoComplete }) => {
            const Control = multiline ? 'textarea' : 'input';
            return (
              <div key={name}>
                <label htmlFor={name} className="mb-2 block font-medium">{label}</label>
                <Control
                  id={name}
                  name={name}
                  type={multiline ? undefined : type}
                  rows={multiline ? 6 : undefined}
                  autoComplete={autoComplete}
                  value={data[name]}
                  onChange={handleChange}
                  required
                  aria-invalid={errors[name] ? true : undefined}
                  aria-describedby={errors[name] ? `${name}-error` : undefined}
                  className="input"
                />
                {errors[name] && <p id={`${name}-error`} className="mt-2 font-normal text-error">{errors[name]}</p>}
              </div>
            );
          })}

          <button type="submit" disabled={status === 'sending'} className="btn btn-solid w-full disabled:opacity-60 sm:w-auto">
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <div role="status" className="font-normal">
            {status === 'sent' && <p>Message sent. I usually reply within 24 hours.</p>}
            {status === 'failed' && <p className="text-error">Your message didn’t send, but it’s still here. Try again, or email me directly at the address above.</p>}
          </div>
        </form>
      </section>
    </>
  );
};

export default Contact;
