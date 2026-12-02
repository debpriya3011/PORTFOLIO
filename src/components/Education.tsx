import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { GraduationCap, Calendar, Award, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EducationItem {
  id?: number;
  institution: string;
  degree?: string;
  fieldOfStudy?: string;
  field_of_study?: string;
  duration?: string;
  start_date?: string;
  end_date?: string;
  grade?: string;
  skills: string | string[];
}

interface Certification {
  id?: number;
  name: string;
  issuer: string;
  issueDate?: string;
  issue_date?: string;
  expiryDate?: string;
  expiry_date?: string;
  credentialId?: string;
  credential_id?: string;
  credentialUrl?: string;
  credential_url?: string;
  skills: string | string[];
}

const defaultEducation: EducationItem[] = [
  {
    institution: 'B.P. Poddar Institute Of Management and Technology',
    duration: '2021 - 2025',
    grade: '8.15 CGPA',
    skills: ['Communication', 'Hindi', 'Computer Science', 'Machine Learning', 'Microsoft PowerPoint', 'Project Management', 'Engineering', 'PostgreSQL', 'Research Skills', 'Teamwork', 'English', 'Leadership', 'Problem Solving']
  },
  {
    institution: 'M. D. B. D. A. V. Public School',
    degree: 'Higher Secondary',
    fieldOfStudy: 'Science',
    duration: 'Mar 2020 - Mar 2021',
    grade: '94.6%',
    skills: ['Communication', 'Hindi', 'Microsoft PowerPoint', 'Bengali', 'English', 'Leadership']
  },
  {
    institution: 'M. D. B. D. A. V. Public School',
    degree: 'Secondary',
    duration: 'Mar 2018 - Mar 2019',
    grade: '94.6%',
    skills: ['Communication', 'Hindi', 'Microsoft PowerPoint', 'Bengali', 'English', 'Leadership']
  }
];

const defaultCertifications: Certification[] = [
  {
    name: 'Claude Code in Action',
    issuer: 'Anthropic',
    issueDate: 'May 2026',
    credentialId: 'uidm2ezhmt58',
    credentialUrl: 'https://verify.skilljar.com/c/uidm2ezhmt58',
    skills: ['Claude API', 'Agent Development', 'Code Generation']
  },
  {
    name: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    issueDate: 'May 2026',
    credentialId: 'vheau2jbtkuh',
    credentialUrl: 'https://verify.skilljar.com/c/vheau2jbtkuh',
    skills: ['Model Context Protocol', 'Context-Aware Agents', 'Prompt Engineering']
  },
  {
    name: 'Introduction to agent skills',
    issuer: 'Anthropic',
    issueDate: 'May 2026',
    credentialId: 'a242vijhmqc3',
    credentialUrl: 'https://verify.skilljar.com/c/a242vijhmqc3',
    skills: ['Agent Skills', 'Skill Integration', 'Task Automation']
  },
  {
    name: 'Building with the Claude API',
    issuer: 'Anthropic',
    issueDate: 'May 2026',
    credentialId: 'czvqv8go8vtx',
    credentialUrl: 'https://verify.skilljar.com/c/czvqv8go8vtx',
    skills: ['Claude API', 'API Integration', 'Generative AI']
  },
  {
    name: 'Accenture North America - Data Analytics and Visualization Job Simulation',
    issuer: 'Forage',
    issueDate: 'Jul 2024',
    credentialId: 'bvLA7jhuGRcA8saCc',
    credentialUrl: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/hzmoNKtzvAzXsEqx8_Accenture%20North%20America_wY4sDTJWALbn2YAst_1722162488539_completion_certificate.pdf',
    skills: ['Engineering', 'Problem Solving', 'Microsoft Excel', 'Analytical Skills', 'Data Analysis', 'Microsoft PowerPoint', 'Project Management']
  },
  {
    name: 'British Airways - Data Science Job Simulation',
    issuer: 'Forage',
    issueDate: 'Jul 2024',
    credentialId: 'yb37CE6EroSHwueag',
    credentialUrl: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/British%20Airways/NjynCWzGSaWXQCxSX_British%20Airways_wY4sDTJWALbn2YAst_1722347934217_completion_certificate.pdf',
    skills: ['Machine Learning']
  },
  {
    name: 'PwC Switzerland - Power BI Job Simulation',
    issuer: 'Forage',
    issueDate: 'Jul 2024',
    credentialId: 'yPAZzttR8RSta2jR4',
    credentialUrl: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/PwC%20Switzerland/a87GpgE6tiku7q3gu_PwC%20Switzerland_wY4sDTJWALbn2YAst_1722321454169_completion_certificate.pdf',
    skills: ['Microsoft Power BI', 'Engineering', 'Microsoft Excel', 'Design', 'Tableau']
  },
  {
    name: 'J.P. Morgan - Software Engineering Job Simulation',
    issuer: 'Forage',
    issueDate: 'Jul 2024',
    credentialId: 'L9EcFifTHs8bNMinb',
    credentialUrl: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/J.P.%20Morgan/R5iK7HMxJGBgaSbvk_J.P.%20Morgan_wY4sDTJWALbn2YAst_1722230718479_completion_certificate.pdf',
    skills: ['Engineering']
  },
  {
    name: 'Python (Basic)',
    issuer: 'HackerRank',
    issueDate: 'Sep 2026',
    credentialId: 'czvqv8go89ddbaaa12dfcvtx',
    credentialUrl: 'https://www.hackerrank.com/certificates/iframe/9ddbaaa12dfc',
    skills: ['Python']
  },
  {
    name: 'Problem Solving (Intermediate)',
    issuer: 'HackerRank',
    issueDate: 'Sep 2026',
    credentialId: '67fe0cb63728',
    credentialUrl: 'https://www.hackerrank.com/certificates/iframe/67fe0cb63728',
    skills: ['Problem Solving']
  },
  {
    name: 'Problem Solving (Basic)',
    issuer: 'HackerRank',
    issueDate: 'Sep 2026',
    credentialId: '9bb0721b53ea',
    credentialUrl: 'https://www.hackerrank.com/certificates/iframe/9bb0721b53ea',
    skills: ['Problem Solving']
  },
  {
    name: 'SQL (Basic)',
    issuer: 'HackerRank',
    issueDate: 'Sep 2026',
    credentialId: '617b6e319397',
    credentialUrl: 'https://www.hackerrank.com/certificates/iframe/617b6e319397',
    skills: ['SQL']
  },
  {
    name: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    issueDate: 'Sep 2026',
    credentialId: '76086319d10f',
    credentialUrl: 'https://www.hackerrank.com/certificates/iframe/76086319d10f',
    skills: ['SQL']
  },
  {
    name: 'SQL (Advanced)',
    issuer: 'HackerRank',
    issueDate: 'Sep 2026',
    credentialId: '3888d46d5bab',
    credentialUrl: 'https://www.hackerrank.com/certificates/iframe/3888d46d5bab',
    skills: ['SQL']
  },
  {
    name: 'Cutshort Certified Machine Learning (ML) - Advanced',
    issuer: 'Cutshort',
    issueDate: 'Oct 2024',
    expiryDate: 'Oct 2025',
    credentialId: '105961',
    credentialUrl: 'https://cutshort.io/certificate/105961',
    skills: ['Machine Learning']
  },
];

function EducationCard({ item, index }: { item: EducationItem; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const duration = item.duration || (item.start_date ? `${item.start_date} - ${item.end_date || 'Present'}` : '');

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="rounded-2xl p-5 card-hover border border-border bg-card shadow-sm"
    >
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center flex-shrink-0 text-sky-600 dark:text-sky-400 shadow-xs">
          <GraduationCap className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-base sm:text-lg mb-1 text-foreground">{item.institution}</h4>
          {(item.degree || item.fieldOfStudy || item.field_of_study) && (
            <p className="text-foreground/80 font-medium text-sm">
              {item.degree}{(item.fieldOfStudy || item.field_of_study) && `, ${item.fieldOfStudy || item.field_of_study}`}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-2 text-xs font-mono text-muted-foreground">
            {duration && (
              <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
                <Calendar className="w-3.5 h-3.5 text-sky-500" />
                {duration}
              </span>
            )}
            {item.grade && (
              <span className="shrink-0 whitespace-nowrap px-2 py-0.5 rounded-md bg-muted border border-border text-foreground/80 text-[11px] font-mono">
                Grade: {item.grade}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CertificationCard({ cert, index }: { cert: Certification; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const skillsArray = Array.isArray(cert.skills) ? cert.skills : JSON.parse(cert.skills || '[]');
  const issueDate = cert.issueDate || cert.issue_date;
  const expiryDate = cert.expiryDate || cert.expiry_date;
  const credentialUrl = cert.credentialUrl || cert.credential_url;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="rounded-2xl p-5 card-hover border border-border bg-card shadow-sm"
    >
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0 text-amber-600 dark:text-amber-400 shadow-xs">
          <Award className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-base mb-1 text-foreground">{cert.name}</h4>
          <p className="text-muted-foreground font-medium text-xs sm:text-sm">{cert.issuer}</p>
          {issueDate && (
            <div className="flex items-center gap-3 mt-1.5 text-xs font-mono text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-amber-500" />
                {issueDate}
                {expiryDate && ` - ${expiryDate}`}
              </span>
            </div>
          )}
          {skillsArray.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2.5">
              {skillsArray.slice(0, 3).map((skill: string) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded-md bg-muted border border-border text-[11px] font-mono text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
              {skillsArray.length > 3 && (
                <span className="px-2 py-0.5 rounded-md bg-muted border border-border text-[11px] font-mono text-muted-foreground">
                  +{skillsArray.length - 3}
                </span>
              )}
            </div>
          )}
          {credentialUrl && (
            <Button
              variant="outline"
              size="sm"
              className="mt-3 text-xs h-7 border-border hover:bg-accent"
              onClick={() => window.open(credentialUrl, '_blank')}
            >
              <ExternalLink className="w-3 h-3 mr-1.5" />
              View Credential
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [education, setEducation] = useState<EducationItem[]>(defaultEducation);
  const [certifications, setCertifications] = useState<Certification[]>(defaultCertifications);

  useEffect(() => {
    fetchAndMergeEducation();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchAndMergeEducation();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    const refreshInterval = setInterval(fetchAndMergeEducation, 30000);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearInterval(refreshInterval);
    };
  }, []);

  const fetchAndMergeEducation = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const [educationRes, certificationsRes] = await Promise.all([
        fetch(`${apiUrl}/api/education`),
        fetch(`${apiUrl}/api/certifications`)
      ]);

      if (educationRes.ok) {
        const dbEducation = await educationRes.json();
        setEducation([...defaultEducation, ...dbEducation]);
      }

      if (certificationsRes.ok) {
        const dbCertifications = await certificationsRes.json();
        setCertifications([...defaultCertifications, ...dbCertifications]);
      }
    } catch (error) {
      console.error('Error fetching education data:', error);
    }
  };

  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span className="text-xs font-mono font-medium tracking-wide">Academic Background</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3 text-foreground">
            Education & <span className="gradient-brand">Certifications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Academic foundation combined with verified certifications from Anthropic, Forage, and industry programs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Education Column */}
          <div>
            <h3 className="text-xl font-bold mb-5 flex items-center gap-2 text-foreground">
              <GraduationCap className="w-5 h-5 text-sky-500" />
              Education
            </h3>
            <div className="space-y-4">
              {education.map((item, index) => (
                <EducationCard key={item.institution} item={item} index={index} />
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div>
            <h3 className="text-xl font-bold mb-5 flex items-center gap-2 text-foreground">
              <Award className="w-5 h-5 text-amber-500" />
              Certifications
            </h3>
            <div className="space-y-4 max-h-[650px] overflow-y-auto pr-2">
              {certifications.map((cert, index) => (
                <CertificationCard key={cert.name} cert={cert} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
