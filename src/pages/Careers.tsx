import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useApp } from '../context/AppContext';
import { Briefcase, Send, FileCheck, CheckCircle, HelpCircle } from 'lucide-react';
import { JobVacancy } from '../types';

export default function Careers() {
  const { t, trackClick } = useApp();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', position: 'Chemical Blending Process Engineer', message: '' });
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<'idle' | 'uploading' | 'success' | 'err'>('idle');
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'err' | null, msg: string }>({ type: null, msg: '' });

  const [jobs, setJobs] = useState<JobVacancy[]>([
    { id: 'vac1', title: 'Chemical Blending Process Engineer', department: 'R&D Laboratory', experience: '4-6 Years', location: 'GIDC Gujarat', is_active: true },
    { id: 'vac2', title: 'Industrial Sales Executive', department: 'Corporate Relations', experience: '2-4 Years', location: 'Mumbai HQ', is_active: true },
    { id: 'vac3', title: 'QC Testing Analyst (Oils)', department: 'Quality Assurance', experience: '1-3 Years', location: 'GIDC Gujarat', is_active: true },
    { id: 'vac4', title: 'Supply Chain Operations Manager', department: 'Material Distribution', experience: '5+ Years', location: 'GIDC Gujarat', is_active: true }
  ]);

  useEffect(() => {
    axios.get('/api/vacancies')
      .then(res => {
        if (res.data && Array.isArray(res.data) && res.data.length > 0) {
          setJobs(res.data.filter((j: any) => j.is_active !== false));
        }
      })
      .catch(err => console.log('Error loading vacancies:', err));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      if (f.size > 5 * 1024 * 1024) {
        alert('Resume file size must not exceed 5MB configuration gates.');
        return;
      }
      setFile(f);
      setUploadProgress('idle');
    }
  };

  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !file) {
      setFormStatus({ type: 'err', msg: 'Please provide name, email and upload your resume PDF.' });
      return;
    }

    setSubmitting(true);
    setUploadProgress('uploading');

    try {
      // 1. Read file to Base64
      const reader = new FileReader();
      const fileUrlPromise = new Promise<string>((resolve, reject) => {
        reader.onload = async () => {
          try {
            const base64Content = reader.result as string;
            // Upload to server uploader
            const uploadRes = await axios.post('/api/upload', {
              fileName: file.name,
              fileContent: base64Content
            });
            resolve(uploadRes.data.file_url);
          } catch (err) {
            reject(err);
          }
        };
        reader.onerror = () => reject(new Error('Reader failed.'));
        reader.readAsDataURL(file);
      });

      const uploadedResumeUrl = await fileUrlPromise;
      setUploadProgress('success');

      // 2. Submit applicant data
      const applyRes = await axios.post('/api/career-apply', {
        ...formData,
        resume_url: uploadedResumeUrl
      });

      if (applyRes.data.success) {
        setFormStatus({ type: 'success', msg: applyRes.data.message });
        setFormData({ name: '', email: '', phone: '', position: 'Chemical Blending Operator', message: '' });
        setFile(null);
        setUploadProgress('idle');
      } else {
        setFormStatus({ type: 'err', msg: 'Job filing failed.' });
      }

    } catch (e: any) {
      setUploadProgress('err');
      setFormStatus({ type: 'err', msg: e.message || 'Transmission failed.' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setFormStatus({ type: null, msg: '' }), 6000);
    }
  };

  return (
    <div id="careers-page" className="bg-slate-900 text-slate-100 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Upper Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold block">{t('Build What Matters')}</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 uppercase">{t('nav_careers')}</h1>
          <p className="text-slate-400 text-xs sm:text-sm font-semibold">
            {t('Join of team of leading chemists, process technicians, and enterprise sales advisors.')}
          </p>
        </div>

        {/* Mid grid: JobList vs Application Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
          
          {/* Vacancy panel */}
          <div className="space-y-6">
            <h2 className="text-sm font-mono font-bold tracking-wider text-slate-300 uppercase">{t('Active Vacancies')}</h2>
            
            <div className="grid grid-cols-1 gap-4">
              {jobs.map((job, idx) => (
                <div 
                  key={job.id || idx}
                  onClick={() => setFormData({ ...formData, position: job.title })}
                  className={`bg-slate-950 border rounded-xl p-5 cursor-pointer text-left transition-colors font-sans hover:bg-slate-900/80 ${formData.position === job.title ? 'border-amber-500 shadow-md shadow-amber-500/5 bg-slate-900' : 'border-slate-800'}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wide">{t(job.title)}</h3>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-400">
                        <span>{t('Dept:')} <b className="text-slate-200 font-medium">{t(job.department || (job as any).dept)}</b></span>
                        <span>{t('Location:')} <b className="text-amber-500 font-medium">{t(job.location)}</b></span>
                        <span>{t('Term:')} <b className="text-slate-300 font-medium">{job.experience || (job as any).exp}</b></span>
                      </div>
                    </div>
                    <span className="bg-slate-900 text-amber-400 text-xxs px-2.5 py-1 rounded border border-slate-800 font-mono font-bold">{t('Review')}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-5 text-center text-xs space-y-2">
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/25 px-2 py-0.5 rounded text-[10px] font-mono tracking-wider font-semibold uppercase">{t('HR Direct')}</span>
              <p className="text-slate-400 text-[11px] leading-relaxed">{t("Don't find a spot representing your expert skillset? Send your detailed portfolio profile directly to our HR dispatch team at: ") || t("Don't find a spot representing your expert skillset? Send your detailed portfolio portfolio directly to our HR dispatch team at:")} <b>careers@paramoxlubricants.com</b></p>
            </div>
          </div>

          {/* Registration form panel */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <h2 className="text-sm font-mono font-bold tracking-wider uppercase text-slate-100">{t('Apply Online Entry')}</h2>
              <span className="text-[10px] text-slate-400 block font-sans">{t('Submit your profile parameters with high-resolution CVs.')}</span>
            </div>

            <form onSubmit={handleCareerSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('Applicant Name')}</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t('Enter name')} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('Email Address')}</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@domain.com" 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('Telephone Number')}</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91" 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium">{t('Job Position Matching')}</label>
                  <select 
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium focus:border-amber-500 focus:outline-none font-sans"
                  >
                    <option value="Chemical Blending Process Engineer">{t('Chemical Blending Process Engineer')}</option>
                    <option value="Industrial Sales Executive">{t('Industrial Sales Executive')}</option>
                    <option value="QC Testing Analyst (Oils)">{t('QC Testing Analyst (Oils)')}</option>
                    <option value="Supply Chain Operations Manager">{t('Supply Chain Operations Manager')}</option>
                    <option value="Other / Open portfolio">{t('Other / Open portfolio')}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 font-medium">{t('Brief Cover Summary / Pitch')}</label>
                <textarea 
                  rows={3} 
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t('Explain your familiarity with lubrication/petrochemical industries...')} 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 font-medium placeholder-slate-400 focus:border-amber-500 focus:outline-none font-sans" 
                />
              </div>

              {/* PDF Resume Uploader */}
              <div className="space-y-2">
                <label className="text-slate-400 font-semibold block font-mono">{t('Upload Resume (PDF/DOCX max 5MB)')}</label>
                <div className="border border-dashed border-slate-800 rounded-xl p-5 text-center bg-slate-900/50 hover:bg-slate-900 transition-colors">
                  <input 
                    type="file" 
                    accept=".pdf,.docx" 
                    required
                    onChange={handleFileChange}
                    className="hidden" 
                    id="resume-file-picker" 
                  />
                  <label htmlFor="resume-file-picker" className="cursor-pointer space-y-2 block">
                    <Briefcase className="text-slate-500 mx-auto" size={20} />
                    <span className="text-slate-400 block tracking-tight leading-normal font-sans">
                      {file ? <b className="text-amber-500/90">{file.name}</b> : t('Click or drag file here to attach CV')}
                    </span>
                    <span className="text-[10px] text-slate-505 block font-sans">{t('Accepted formats: PDF or Word formats up to 5MB')}</span>
                  </label>
                </div>
                {uploadProgress === 'uploading' && (
                  <div className="text-[10px] text-amber-500 font-mono">{t('Uploading resume file package, packaging base64 bytes...')}</div>
                )}
                {uploadProgress === 'success' && (
                  <div className="text-[10px] text-emerald-400 font-sans flex items-center gap-1.5"><FileCheck size={12} /> {t('Resume file compiled into public/uploads. Code ready.')}</div>
                )}
              </div>

              {formStatus.type === 'success' && (
                <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl leading-relaxed text-[11px] font-sans">
                  {t(formStatus.msg)}
                </div>
              )}
              {formStatus.type === 'err' && (
                <div className="bg-red-950/40 border border-red-500/30 text-red-500 p-4 rounded-xl leading-relaxed text-[11px] font-sans">
                  {t(formStatus.msg)}
                </div>
              )}

              <button 
                type="submit" 
                disabled={submitting}
                className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-805 text-slate-950 font-bold tracking-wider uppercase font-sans w-full py-3.5 rounded-xl text-center select-none shadow hover:shadow-lg transition-all cursor-pointer"
              >
                {submitting ? t('Transmitting credentials...') : t('File Employment application')}
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
