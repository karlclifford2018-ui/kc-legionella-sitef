
import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ThermometerSun, ShowerHead, FileChartColumn, ClipboardCheck, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { SITE } from './config';
import { submitEnquiry } from './form';

const Section = ({ id, title, children, subtitle }) => (
  <section id={id} className='max-w-6xl mx-auto px-4 sm:px-6 py-16'>
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
      <h2 className='text-3xl sm:text-4xl font-bold text-slate-800'>{title}</h2>
      {subtitle && <p className='mt-2 text-slate-600 text-lg'>{subtitle}</p>}
      <div className='mt-8'>{children}</div>
    </motion.div>
  </section>
);

export default function App() {
  const [status, setStatus] = useState(null);
  const formRef = useRef(null);

  const onSubmit = (e) => {
    e.preventDefault();
    submitEnquiry(formRef.current, setStatus);
  };

  return (
    <div className='min-h-screen bg-white text-slate-800'>
      <header className='sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <img src='/logo.png' alt='KC Legionella Consultants logo' className='w-10 h-10 rounded' />
            <div>
              <div className='text-xl font-bold tracking-tight text-slate-900'>KC Legionella Consultants</div>
              <div className='text-xs text-slate-500'>Specialists in Legionella Compliance & Risk Assessment</div>
            </div>
          </div>
          <div className='hidden md:flex items-center gap-3'>
            <a href={`tel:${SITE.phone}`} className='px-3 py-1.5 rounded-2xl border border-slate-300 hover:border-slate-400 text-sm'>Call {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className='px-3 py-1.5 rounded-2xl border border-slate-300 hover:border-slate-400 text-sm'>Email Us</a>
            <a href='#contact' className='px-4 py-2 rounded-2xl shadow-sm bg-blue-600 text-white hover:bg-blue-700 transition text-sm'>Get a Quote</a>
          </div>
        </div>
      </header>

      <section className='relative overflow-hidden'>
        <div className='pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20 relative z-10'>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className='rounded-2xl p-4 sm:p-6 mb-6 bg-white/70 ring-1 ring-slate-200'>
            <div className='text-center text-slate-800 font-semibold text-lg sm:text-xl'>
              <span className='inline-flex items-center gap-2 mr-4'><Phone className='w-5 h-5'/> <a href={`tel:${SITE.phone}`} className='underline'>{SITE.phone}</a></span>
              <span className='inline-flex items-center gap-2'><Mail className='w-5 h-5'/> <a href={`mailto:${SITE.email}`} className='underline'>{SITE.email}</a></span>
            </div>
          </motion.div>

          <div className='grid lg:grid-cols-2 gap-10 items-center'>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className='text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900'>
                Legionella Risk Assessments that keep you <span className='text-blue-700'>compliant</span>
              </h1>
              <p className='mt-4 text-lg text-slate-600'>
                We help landlords, facilities managers, and duty holders meet HSE guidance with clear reports, action plans, and ongoing monitoring.
              </p>
              <div className='mt-6 flex flex-wrap gap-3'>
                <a href={`tel:${SITE.phone}`} className='px-5 py-3 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow-md'>Call {SITE.phone}</a>
                <a href={`mailto:${SITE.email}`} className='px-5 py-3 rounded-2xl border border-slate-300 hover:border-slate-400'>Email Us</a>
              </div>
              <div className='mt-6 flex items-center gap-3 text-sm text-slate-500'>
                <CheckCircle2 className='w-5 h-5 text-blue-600' /> UK-based • Rapid turnaround • Clear, actionable reports
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className='justify-self-center'>
              <div className='relative p-6 rounded-2xl bg-white shadow-xl ring-1 ring-slate-100 w-full max-w-md'>
                <div className='absolute -top-8 left-1/2 -translate-x-1/2 bg-white rounded-full p-3 shadow'>
                  <img src='/logo.png' alt='KC logo' className='w-14 h-14 rounded' />
                </div>
                <h3 className='mt-8 text-center text-xl font-semibold'>What we deliver</h3>
                <ul className='mt-4 space-y-3 text-slate-600'>
                  <li className='flex gap-3'><ShieldCheck className='w-5 h-5 text-blue-700 mt-0.5'/> ACOP L8 & HSG274 aligned assessments</li>
                  <li className='flex gap-3'><FileChartColumn className='w-5 h-5 text-blue-700 mt-0.5'/> Action plans with priority & timescales</li>
                  <li className='flex gap-3'><ThermometerSun className='w-5 h-5 text-blue-700 mt-0.5'/> Temperature & flushing regimes</li>
                  <li className='flex gap-3'><ShowerHead className='w-5 h-5 text-blue-700 mt-0.5'/> Practical hygiene controls</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Section id='services' title='Services' subtitle='End-to-end Legionella compliance support'>
        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {[
            { icon: <ClipboardCheck className='w-6 h-6'/>, title: 'Risk Assessments', desc: 'On-site surveys, schematic review, and clear risk ratings.' },
            { icon: <ThermometerSun className='w-6 h-6'/>, title: 'Monitoring & Testing', desc: 'Temperature checks, flushing logs, and sampling where required.' },
            { icon: <ShowerHead className='w-6 h-6'/>, title: 'Remedial Guidance', desc: 'Practical fixes—dead legs removal, insulation, valve upgrades.' },
            { icon: <FileChartColumn className='w-6 h-6'/>, title: 'Documentation & Training', desc: 'Logbooks, procedures, and toolbox talks for duty holders.' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
              className='rounded-2xl p-5 bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-md transition'>
              <div className='w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 mb-3'>{s.icon}</div>
              <h3 className='font-semibold text-lg'>{s.title}</h3>
              <p className='mt-1 text-slate-600 text-sm'>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id='contact' title='Get a Quote' subtitle='Tell us about your property or portfolio'>
        <div className='grid lg:grid-cols-2 gap-8'>
          <form ref={formRef} onSubmit={onSubmit} className='rounded-2xl p-6 bg-white shadow-sm ring-1 ring-slate-200'>
            <div className='grid sm:grid-cols-2 gap-4'>
              <div>
                <label className='text-sm text-slate-600'>Name</label>
                <input name='name' type='text' required className='mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600' placeholder='Your name'/>
              </div>
              <div>
                <label className='text-sm text-slate-600'>Email</label>
                <input name='email' type='email' required className='mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600' placeholder='you@example.com'/>
              </div>
              <div className='sm:col-span-2'>
                <label className='text-sm text-slate-600'>Property Type</label>
                <input name='property' type='text' className='mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600' placeholder='e.g., 3‑bed house, HMO, office, care home'/>
              </div>
              <div className='sm:col-span-2'>
                <label className='text-sm text-slate-600'>Message</label>
                <textarea name='message' className='mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-blue-600' placeholder='Tell us what you need'></textarea>
              </div>
            </div>
            <button type='submit' className='mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow'>Send Enquiry</button>
            {status && <p className={`mt-3 text-sm ${status.ok ? 'text-green-700' : 'text-red-700'}`}>{status.message}</p>}
            <p className='mt-1 text-xs text-slate-500'>Tip: You can also call us on {SITE.phone} or email {SITE.email}.</p>
          </form>
          <div className='rounded-2xl p-6 bg-white shadow-sm ring-1 ring-slate-200 space-y-4'>
            <div className='flex items-start gap-3'><Phone className='w-5 h-5 text-blue-700'/><a href={`tel:${SITE.phone}`} className='font-semibold'>{SITE.phone}</a></div>
            <div className='flex items-start gap-3'><Mail className='w-5 h-5 text-blue-700'/><a href={`mailto:${SITE.email}`} className='font-semibold'>{SITE.email}</a></div>
            <div className='flex items-start gap-3'><MapPin className='w-5 h-5 text-blue-700'/><a href={`https://www.${SITE.domain}`} target='_blank' rel='noreferrer'>www.{SITE.domain}</a></div>
            <div className='pt-4 border-t border-slate-200 text-sm text-slate-600'>Prefer email? Send us your property details and we’ll reply with a fixed quote.</div>
          </div>
        </div>
      </Section>

      <footer className='mt-8 py-10 bg-slate-50 border-t border-slate-200'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4'>
          <div className='flex items-center gap-3'>
            <img src='/logo.png' alt='KC logo' className='w-8 h-8 rounded' />
            <div className='text-sm'>© {new Date().getFullYear()} KC Legionella Consultants. All rights reserved.</div>
          </div>
          <div className='text-sm flex gap-6'>
            <a href={`https://www.${SITE.domain}`} className='hover:text-blue-700'>www.{SITE.domain}</a>
            <a href={`mailto:${SITE.email}`} className='hover:text-blue-700'>{SITE.email}</a>
            <a href={`tel:${SITE.phone}`} className='hover:text-blue-700'>{SITE.phone}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
