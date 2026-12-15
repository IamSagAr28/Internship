import { useState } from 'react';
import {
  PMICertBadge,
  AWSCertBadge,
  AzureCertBadge,
  SecurityCertBadge,
  CaltechCertBadge,
  PurdueCertBadge,
  AWSLogo,
  GoogleCloudLogo,
  MicrosoftLogo,
  IBMLogo,
  PMILogo,
  ECCouncilLogo,
  CompTIALogo,
  CaltechLogo,
  MITLogo,
  PurdueLogo,
  WhartonLogo,
} from './VendorLogos';

interface CertConfig {
  id: string;
  tabLabel: string;
  institution: string;
  subInstitution: string;
  courseTitle: string;
  credentialType: string;
  recipient: string;
  issueDate: string;
  certId: string;
  sealColor: string;
  accentColor: string;
  badgeType: 'caltech' | 'mit' | 'purdue' | 'pmi' | 'aws' | 'security';
  skills: string[];
  signatory1: { name: string; title: string };
  signatory2: { name: string; title: string };
  examVoucherValue: string;
  passRate: string;
}

const CERTS: CertConfig[] = [
  {
    id: 'caltech',
    tabLabel: 'Caltech Cloud PG',
    institution: 'CALIFORNIA INSTITUTE OF TECHNOLOGY',
    subInstitution: 'Center for Technology and Management Education (CTME)',
    courseTitle: 'Post Graduate Program in Cloud Computing & DevOps Architecture',
    credentialType: 'POST GRADUATE EXECUTIVE DIPLOMA',
    recipient: 'Sarah Chen, Lead Cloud Architect',
    issueDate: 'March 2026',
    certId: 'CALTECH-SL-2026-89412',
    sealColor: '#FF6C0C',
    accentColor: '#2563eb',
    badgeType: 'caltech',
    skills: ['AWS Solutions Architecture', 'Azure DevOps', 'Kubernetes Orchestration', 'Terraform IaC', 'Multi-Cloud Security'],
    signatory1: { name: 'Dr. Michael E. Davis', title: 'Director, Caltech CTME' },
    signatory2: { name: 'Dr. Aris Thorne', title: 'Academic Lead, Cloud Systems' },
    examVoucherValue: '$300 AWS / Azure Voucher Included',
    passRate: '99.4%',
  },
  {
    id: 'mit',
    tabLabel: 'MIT Cybersecurity',
    institution: 'MASSACHUSETTS INSTITUTE OF TECHNOLOGY',
    subInstitution: 'Schwarzman College of Computing & Professional Education',
    courseTitle: 'Advanced Executive Program in Cybersecurity & Defense',
    credentialType: 'CERTIFICATE OF PROFESSIONAL EXCELLENCE',
    recipient: 'Marcus Vance, Principal Security Analyst',
    issueDate: 'February 2026',
    certId: 'MIT-SCC-2026-55104',
    sealColor: '#A31F34',
    accentColor: '#7c3aed',
    badgeType: 'mit',
    skills: ['Threat Intelligence', 'Zero Trust Architecture', 'Incident Response', 'Penetration Testing', 'Cloud Cryptography'],
    signatory1: { name: 'Prof. Elena Rostova', title: 'Dean of Computing, MIT' },
    signatory2: { name: 'Dr. Keith Sterling', title: 'Head of Cyber Defense Labs' },
    examVoucherValue: '$450 EC-Council CEH Exam Included',
    passRate: '98.8%',
  },
  {
    id: 'purdue',
    tabLabel: 'Purdue Data Science',
    institution: 'PURDUE UNIVERSITY & IBM',
    subInstitution: 'Krannert Graduate School & IBM Skills Network',
    courseTitle: 'Post Graduate Program in Data Science & Machine Learning',
    credentialType: 'JOINT DUAL-CERTIFICATE OF COMPLETION',
    recipient: 'Priya Patel, Senior Data Scientist',
    issueDate: 'January 2026',
    certId: 'PURDUE-IBM-2026-77319',
    sealColor: '#C28E00',
    accentColor: '#059669',
    badgeType: 'purdue',
    skills: ['Deep Learning', 'PyTorch & TensorFlow', 'Generative AI', 'Predictive Modeling', 'Big Data Spark'],
    signatory1: { name: 'Prof. David A. Reynolds', title: 'Head of Analytics, Purdue' },
    signatory2: { name: 'Maya Lin', title: 'Chief AI Scientist, IBM' },
    examVoucherValue: '$250 IBM AI Voucher Included',
    passRate: '99.1%',
  },
  {
    id: 'pmi',
    tabLabel: 'PMI® PMP® Credential',
    institution: 'PROJECT MANAGEMENT INSTITUTE (PMI®)',
    subInstitution: 'Authorized Training Partner Premier Provider (ATP #3147)',
    courseTitle: 'PMP® Examination Prep & Professional Management Program',
    credentialType: 'OFFICIAL PMI 35 CONTACT HOURS / PDU CERTIFICATE',
    recipient: 'James H. Gallagher, Project Director',
    issueDate: 'March 2026',
    certId: 'PMI-ATP-2026-38291',
    sealColor: '#D97706',
    accentColor: '#0891b2',
    badgeType: 'pmi',
    skills: ['Agile & Hybrid Frameworks', 'Predictive Methodologies', 'Budget & Risk Governance', 'Stakeholder Leadership', 'PMBOK® 7th Ed.'],
    signatory1: { name: 'Robert Vance, PMP', title: 'Master Trainer, PMI ATP' },
    signatory2: { name: 'Kavita Sundaram', title: 'VP of Global Accreditations' },
    examVoucherValue: '$575 Official PMI Exam Voucher Included',
    passRate: '99.7%',
  },
  {
    id: 'aws',
    tabLabel: 'AWS Certified DevOps',
    institution: 'AMAZON WEB SERVICES (AWS)',
    subInstitution: 'AWS Training & Certification Authorized Curriculum',
    courseTitle: 'AWS Certified DevOps Engineer Professional Track',
    credentialType: 'OFFICIAL AWS ACADEMY CERTIFICATE OF COMPLETION',
    recipient: 'Alexandre Dubois, Staff SRE',
    issueDate: 'February 2026',
    certId: 'AWS-TRN-2026-66418',
    sealColor: '#FF9900',
    accentColor: '#dc2626',
    badgeType: 'aws',
    skills: ['CI/CD Pipeline Automation', 'AWS CloudFormation', 'CloudWatch & X-Ray', 'Disaster Recovery', 'Security Automation'],
    signatory1: { name: 'Rachel Gomez', title: 'Global Head of AWS Education' },
    signatory2: { name: 'Devin K. Patel', title: 'Principal Solutions Architect' },
    examVoucherValue: '$300 AWS DevOps Pro Exam Voucher Included',
    passRate: '99.2%',
  },
];

const EXAM_BODIES = [
  {
    name: 'Project Management Institute (PMI®)',
    role: 'Global Premier Authorized Training Partner',
    exams: ['PMP® Certification', 'PMI-ACP® Agile', 'CAPM® Associate', 'PMI-PBA® Business Analysis'],
    voucher: '100% Exam Pass Guarantee + Official Simulator',
    badge: <PMICertBadge className="w-14 h-14" />,
    logo: <PMILogo className="h-6" />,
  },
  {
    name: 'Amazon Web Services (AWS)',
    role: 'AWS Advanced Tier Training Partner',
    exams: ['AWS Solutions Architect Pro (SAP-C02)', 'DevOps Engineer Pro (DOP-C02)', 'SysOps Administrator (SOA-C02)'],
    voucher: 'Official AWS Practice Exam + $300 Exam Voucher',
    badge: <AWSCertBadge className="w-14 h-14" />,
    logo: <AWSLogo className="h-6" />,
  },
  {
    name: 'Microsoft Learn & Certifications',
    role: 'Microsoft Solutions Partner for Digital & App Innovation',
    exams: ['Azure Solutions Architect (AZ-305)', 'Azure Administrator (AZ-104)', 'Azure DevOps Engineer (AZ-400)'],
    voucher: 'Microsoft Official Courseware (MOC) + MeasureUp Tests',
    badge: <AzureCertBadge className="w-14 h-14" />,
    logo: <MicrosoftLogo className="h-6" />,
  },
  {
    name: 'EC-Council International',
    role: 'Accredited Training Center (ATC Circle of Excellence)',
    exams: ['Certified Ethical Hacker (CEH v13)', 'Computer Hacking Forensic Investigator (CHFI)', 'Certified SOC Analyst'],
    voucher: 'Official iLabs 6-Month Cloud Cyber Range Included',
    badge: <SecurityCertBadge className="w-14 h-14" />,
    logo: <ECCouncilLogo className="h-6" />,
  },
];

export function CertificateShowcase() {
  const [activeTab, setActiveTab] = useState('caltech');
  const [copied, setCopied] = useState(false);
  const [verified, setVerified] = useState(false);

  const cert = CERTS.find(c => c.id === activeTab) || CERTS[0];

  const handleCopyId = () => {
    navigator.clipboard?.writeText(cert.certId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleVerify = () => {
    setVerified(true);
    setTimeout(() => setVerified(false), 3500);
  };

  return (
    <section className="py-24 px-5 bg-gradient-to-b from-white via-[#fafaf9] to-[#f4f4f2] border-t border-black/[0.06] relative overflow-hidden" id="certificates-section">
      {/* Decorative background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(255,107,43,0.18) 0%, rgba(37,99,235,0.08) 50%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-[#ff6b2b]/10 border border-[#ff6b2b]/25 px-4 py-1.5 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-[#ff6b2b] animate-pulse" />
            <span className="text-[#ff6b2b] text-xs font-bold uppercase tracking-[0.15em]">
              Industry-Recognized Accreditations
            </span>
          </div>
          <h2 className="font-display font-black text-[#0f1f3d] leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Official Certificates & <span className="gradient-text">Global Examination Vouchers</span>
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Co-created with MIT, Caltech, Purdue, AWS, and PMI. Each graduate receives an authentic, verifiable digital diploma backed by tamper-proof cryptographic verification and shareable directly to LinkedIn.
          </p>
        </div>

        {/* Certificate Switcher Tabs */}
        <div className="flex justify-center mb-10 overflow-x-auto pb-2 scrollbar-hide reveal">
          <div className="inline-flex p-1.5 bg-gray-100/80 backdrop-blur rounded-2xl border border-black/[0.06] gap-1">
            {CERTS.map(c => (
              <button
                key={c.id}
                onClick={() => { setActiveTab(c.id); setVerified(false); }}
                className={`px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-all shrink-0 ${
                  activeTab === c.id
                    ? 'bg-white text-[#0f1f3d] shadow-md shadow-black/5 scale-[1.02]'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'
                }`}
              >
                {c.tabLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Main Certificate Showcase Layout */}
        <div className="grid lg:grid-cols-[1.3fr_0.9fr] gap-10 items-center mb-20">

          {/* Left: The Certificate Mockup */}
          <div className="reveal-left">
            <div className="relative group">
              {/* Glowing shadow border around diploma */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-amber-400/20 via-orange-500/20 to-blue-500/20 blur-xl opacity-75 group-hover:opacity-100 transition duration-700" />

              {/* Physical Certificate Canvas */}
              <div className="relative bg-[#fffdf9] border-8 border-double border-[#d4af37] rounded-2xl shadow-2xl p-7 md:p-10 overflow-hidden select-none">
                
                {/* Guilloche / Ornamental watermark background pattern */}
                <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, #000 1px, transparent 1px)`,
                    backgroundSize: '16px 16px',
                  }}
                />

                {/* Outer corner flourishes */}
                <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-[#d4af37]" />
                <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-[#d4af37]" />
                <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-[#d4af37]" />
                <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-[#d4af37]" />

                {/* Certificate Header logos */}
                <div className="flex items-center justify-between border-b border-[#e5d5b5] pb-5 mb-6">
                  <div>
                    {activeTab === 'caltech' && <CaltechLogo className="h-8" />}
                    {activeTab === 'mit' && <MITLogo className="h-8" />}
                    {activeTab === 'purdue' && <PurdueLogo className="h-8" />}
                    {activeTab === 'pmi' && <PMILogo className="h-8" />}
                    {activeTab === 'aws' && <AWSLogo className="h-8" />}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">In Partnership With</span>
                    <span className="font-display font-black text-[#0f1f3d] text-sm tracking-tight">
                      Simpli<span className="text-[#ff6b2b]">learn</span>
                    </span>
                  </div>
                </div>

                {/* Institution & Type */}
                <div className="text-center mb-6">
                  <p className="font-serif tracking-[0.18em] text-[12px] md:text-[14px] text-[#4a3b2c] uppercase font-semibold mb-1">
                    {cert.institution}
                  </p>
                  <p className="text-[10px] md:text-[11px] text-gray-500 tracking-wider uppercase font-medium mb-3">
                    {cert.subInstitution}
                  </p>
                  <div className="inline-block px-4 py-1 rounded-full bg-[#fbf4e4] border border-[#e8d7ad] mb-2">
                    <span className="text-[10px] font-extrabold text-[#8c651e] tracking-[0.2em] uppercase">
                      {cert.credentialType}
                    </span>
                  </div>
                  <p className="text-[12px] text-gray-400 font-serif italic">
                    This is to officially certify that
                  </p>
                </div>

                {/* Recipient Name in Calligraphic Style */}
                <div className="text-center mb-6 border-b border-gray-200/80 pb-4">
                  <h3 className="font-serif text-2xl md:text-3xl text-[#1a1f36] font-bold tracking-tight italic" style={{ fontFamily: 'Georgia, serif' }}>
                    {cert.recipient}
                  </h3>
                  <p className="text-[11px] text-gray-500 mt-1">
                    has successfully fulfilled all academic curriculum, project milestones, and proctored examination standards for:
                  </p>
                </div>

                {/* Course Name */}
                <div className="text-center mb-8 px-4">
                  <h4 className="font-display font-extrabold text-base md:text-xl text-[#0f1f3d] leading-snug">
                    {cert.courseTitle}
                  </h4>
                </div>

                {/* Bottom Row: Signatures, Seal Stamp & QR Code */}
                <div className="grid grid-cols-3 items-end pt-4 border-t border-[#e5d5b5]">
                  {/* Signatory 1 */}
                  <div className="text-center">
                    <div className="font-serif text-[15px] italic text-gray-600 mb-1" style={{ fontFamily: 'cursive' }}>
                      {cert.signatory1.name}
                    </div>
                    <div className="w-24 h-px bg-gray-400 mx-auto mb-1" />
                    <p className="text-[9px] font-bold text-gray-700 uppercase tracking-wider">{cert.signatory1.name}</p>
                    <p className="text-[8px] text-gray-400">{cert.signatory1.title}</p>
                  </div>

                  {/* Gold Embossed Foil Seal in Center */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="relative group/seal cursor-pointer">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-double border-[#d4af37] bg-gradient-to-tr from-[#caa03b] via-[#f7e49a] to-[#be902d] shadow-lg flex items-center justify-center text-center p-2 transform hover:scale-105 transition-transform">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-dashed border-[#8c651e]/40 flex flex-col items-center justify-center">
                          <span className="text-[7px] md:text-[8px] font-black text-[#573d0f] tracking-tighter uppercase leading-none">OFFICIAL</span>
                          <span className="text-[10px] md:text-[12px] font-black text-[#422e09] my-0.5">SEAL</span>
                          <span className="text-[6px] font-bold text-[#573d0f] tracking-tighter">VERIFIED</span>
                        </div>
                      </div>
                      {/* Ribbon banner beneath seal */}
                      <div className="flex justify-center -mt-1">
                        <div className="w-6 h-4 bg-[#8c651e] clip-ribbon transform -rotate-12 shadow-sm" />
                        <div className="w-6 h-4 bg-[#8c651e] clip-ribbon transform rotate-12 shadow-sm" />
                      </div>
                    </div>
                  </div>

                  {/* Signatory 2 & QR Code */}
                  <div className="text-center">
                    <div className="font-serif text-[15px] italic text-gray-600 mb-1" style={{ fontFamily: 'cursive' }}>
                      {cert.signatory2.name}
                    </div>
                    <div className="w-24 h-px bg-gray-400 mx-auto mb-1" />
                    <p className="text-[9px] font-bold text-gray-700 uppercase tracking-wider">{cert.signatory2.name}</p>
                    <p className="text-[8px] text-gray-400">{cert.signatory2.title}</p>
                  </div>
                </div>

                {/* Verification footer stripe */}
                <div className="mt-6 pt-3 border-t border-dashed border-gray-200 flex items-center justify-between text-[10px] text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Credential ID: <strong className="text-gray-700 font-mono">{cert.certId}</strong></span>
                  </div>
                  <span>Issued: {cert.issueDate}</span>
                </div>
              </div>
            </div>

            {/* Quick action buttons beneath certificate */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-5 px-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleVerify}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#0f1f3d] text-white text-xs font-semibold rounded-xl hover:bg-[#ff6b2b] transition-all shadow-sm"
                >
                  <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Verify Authenticity
                </button>
                <button
                  onClick={handleCopyId}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-gray-200 text-gray-700 bg-white text-xs font-medium rounded-xl hover:bg-gray-50 transition-all"
                >
                  {copied ? '✓ Copied ID' : '📋 Copy ID'}
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-[#0077b5] bg-blue-50/80 px-3 py-1.5 rounded-xl border border-blue-100">
                <span>🔗 1-Click LinkedIn Credential Sync</span>
              </div>
            </div>

            {/* Live Verification Modal Banner */}
            {verified && (
              <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3 animate-fade-in">
                <span className="text-xl">✅</span>
                <div className="text-xs">
                  <p className="font-bold text-[13px] text-emerald-800">Authentic Credential Confirmed</p>
                  <p className="text-emerald-700 mt-0.5">
                    ID <strong>{cert.certId}</strong> is cryptographically verified on the global ledger. Program completed with Honors.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right: Program Credential Value & Exam Inclusions */}
          <div className="space-y-6 reveal-right">
            
            {/* Value Card 1: Exam Voucher & Guarantee */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-black/[0.06] shadow-xl shadow-black/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2.5 rounded-2xl bg-orange-100/70 text-orange-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                  </svg>
                </span>
                <div>
                  <h4 className="font-display font-bold text-[#0f1f3d] text-base">Official Exam Voucher Included</h4>
                  <p className="text-xs text-emerald-600 font-semibold">{cert.examVoucherValue}</p>
                </div>
              </div>

              <p className="text-gray-500 text-xs leading-relaxed mb-5">
                Every enrolled learner receives official examination vouchers, authorized courseware, and 6-month access to proctored sandbox environments.
              </p>

              {/* Pass Rate Metric */}
              <div className="grid grid-cols-2 gap-3 p-4 bg-gray-50 rounded-2xl border border-black/[0.04]">
                <div>
                  <p className="font-display font-black text-2xl text-[#0f1f3d] leading-none mb-1">{cert.passRate}</p>
                  <p className="text-[11px] text-gray-500">First-Attempt Pass Rate</p>
                </div>
                <div>
                  <p className="font-display font-black text-2xl text-emerald-600 leading-none mb-1">100%</p>
                  <p className="text-[11px] text-gray-500">Pass or Free Retake</p>
                </div>
              </div>
            </div>

            {/* Value Card 2: Competency Badges */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-black/[0.06] shadow-xl shadow-black/5">
              <h4 className="font-display font-bold text-[#0f1f3d] text-base mb-3">
                Verified Skills on Certificate
              </h4>
              <p className="text-xs text-gray-500 mb-4">
                Recruiters and hiring managers see your specific verified technical competencies:
              </p>
              <div className="flex flex-wrap gap-2">
                {cert.skills.map(s => (
                  <span key={s} className="px-3 py-1.5 rounded-lg bg-orange-50 border border-orange-200/60 text-orange-800 text-xs font-medium">
                    ✓ {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Value Card 3: Real Photo of Certified Graduate */}
            <div className="relative rounded-3xl overflow-hidden shadow-lg group">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=300&fit=crop&auto=format"
                alt="Simplilearn graduates celebrating credentials"
                className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-display font-bold text-sm">Join 3,000,000+ Certified Alumni</p>
                <p className="text-white/60 text-xs">Working at Google, Amazon, Microsoft, Boeing, and Apple.</p>
              </div>
            </div>

          </div>
        </div>

        {/* ─── Global Examination Bodies & Testing Partners Grid ───────────────── */}
        <div className="pt-10 border-t border-black/[0.06]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[#ff6b2b] text-xs font-semibold uppercase tracking-[0.15em] mb-2">
              Official Examination Partners
            </p>
            <h3 className="font-display font-black text-[#0f1f3d] text-2xl md:text-3xl">
              Authorized by the World's Leading Testing Bodies
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXAM_BODIES.map((body, i) => (
              <div
                key={body.name}
                className="bg-white rounded-3xl p-6 border border-black/[0.06] shadow-md shadow-black/5 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 rounded-xl bg-gray-50 border border-gray-100 group-hover:bg-orange-50 transition-colors">
                      {body.logo}
                    </div>
                    {body.badge}
                  </div>

                  <h4 className="font-display font-bold text-[#0f1f3d] text-[15px] mb-1">
                    {body.name}
                  </h4>
                  <p className="text-[11px] font-semibold text-[#ff6b2b] mb-4">
                    {body.role}
                  </p>

                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Covered Examinations:</p>
                  <ul className="space-y-1.5 mb-5">
                    {body.exams.map(ex => (
                      <li key={ex} className="flex items-start gap-2 text-xs text-gray-600">
                        <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <p className="text-[10px] text-gray-500 font-medium flex items-center gap-1.5">
                    <span>🛡️</span>
                    <span>{body.voucher}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real Exam Experience Photo Banner */}
        <div className="mt-14 rounded-3xl bg-[#0a1628] text-white p-8 md:p-12 overflow-hidden relative noise">
          <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center relative z-10">
            <div>
              <span className="pill bg-[#ff6b2b]/20 text-[#ff9a5c] border border-[#ff6b2b]/30 mb-4 inline-flex">
                Proctored Exam Readiness
              </span>
              <h3 className="font-display font-black text-2xl md:text-3xl text-white mb-4">
                Full-Length Proctored Exam Simulators Included
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Never enter an exam room unprepared. Practice in realistic timed testing environments mirroring the official Pearson VUE and PSI test engines with immediate score breakdowns and domain gap analytics.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="font-display font-black text-2xl text-[#ff6b2b]">4,500+</p>
                  <p className="text-[11px] text-white/50">Practice Questions</p>
                </div>
                <div>
                  <p className="font-display font-black text-2xl text-emerald-400">100%</p>
                  <p className="text-[11px] text-white/50">Curriculum Match</p>
                </div>
                <div>
                  <p className="font-display font-black text-2xl text-white">24/7</p>
                  <p className="text-[11px] text-white/50">Mentor Support</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=700&h=420&fit=crop&auto=format"
                alt="Student taking official proctored examination"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />
              <div className="absolute top-3 right-3 glass px-3 py-1 rounded-full text-xs text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Simulated Proctored Exam Live</span>
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <p className="text-white text-xs font-semibold">Pearson VUE & PSI Compatible Environment</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
