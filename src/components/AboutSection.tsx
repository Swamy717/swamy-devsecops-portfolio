import { useState } from 'react';
import { Award, Cloud, GraduationCap, MapPin, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  const pillars = [
    {
      index: '01.',
      title: 'Security Inside the DevOps Lifecycle',
      description:
        'Treating security as an engineering discipline from day one—combining version control hygiene, containerized deployments, and secure CI/CD fundamentals to reduce risk before release.',
    },
    {
      index: '02.',
      title: 'Cloud Infrastructure & Automation',
      description:
        'Practicing resilient AWS architecture across EC2, S3, IAM, VPC, CloudWatch, and AWS Backup while building foundational automation skills in Docker, Linux Bash, and Terraform.',
    },
    {
      index: '03.',
      title: 'Threat Detection & SOC Operations',
      description:
        'Applying EC-Council CSA knowledge with Splunk, ELK Stack, Sysmon, and the MITRE ATT&CK framework to monitor logs, identify brute-force or PowerShell anomalies, and support structured incident triage.',
    },
  ];

  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium text-blue-600 dark:text-cyan-400">
            01. About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Bridging cloud automation with defensive security engineering
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual / Profile Placeholder Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/80 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0B1120]/75 lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 lg:aspect-auto lg:min-h-[260px] lg:flex-1">
              {!imgError ? (
                <img
                  src={PROFILE.aboutImage}
                  alt="Cybersecurity and DevOps engineering workstation visual placeholder for Swamy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950 p-6 text-center text-slate-300">
                  <Shield className="h-10 w-10 text-cyan-400" />
                  <p className="mt-3 font-display text-base font-semibold text-white">Swamy</p>
                  <p className="mt-1 text-xs text-slate-400">Profile Visual Placeholder</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent px-5 pb-4 pt-12">
                <p className="text-xs font-medium text-slate-200">
                  Profile photo placeholder · Engineering workspace preview
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 p-6 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Base Location</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{PROFILE.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Graduation</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                    B.Tech CS · {EDUCATION.graduationYear}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Primary Credential</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">EC-Council CSA</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Cloud className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Core Track</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    DevOps &amp; Security Ops
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Prose */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center space-y-5 text-[15.5px] leading-[1.75] text-slate-600 dark:text-slate-300 lg:col-span-7"
          >
            <p>
              I am pursuing my{' '}
              <strong className="font-semibold text-slate-950 dark:text-white">
                Bachelor of Technology in Computer Science (Cybersecurity)
              </strong>{' '}
              at Garden City University, Bengaluru (Class of 2026), complemented by my{' '}
              <strong className="font-semibold text-slate-950 dark:text-white">
                EC-Council Certified SOC Analyst (CSA)
              </strong>{' '}
              certification, Cisco Threat Investigation training, and IBM certification in applying
              generative AI to software development.
            </p>
            <p>
              My technical focus sits at the intersection of{' '}
              <strong className="font-semibold text-slate-950 dark:text-white">
                DevOps, DevSecOps, and Security Operations
              </strong>
              . Rather than treating security as an afterthought, I am deeply interested in
              integrating security directly into the DevOps lifecycle—automating infrastructure,
              containerizing applications cleanly, monitoring security telemetry for threats, and
              building secure, scalable software systems.
            </p>
            <p>
              Through hands-on projects and security labs—including containerizing the PrimeCart
              Flask application with Docker, building a multi-host SIEM threat detection lab using
              Splunk, ELK Stack, and Sysmon, practicing EC2 disaster recovery with AWS Backup and
              IAM, and developing a Retrieval-Augmented Generation (RAG) chatbot—I continuously
              translate academic fundamentals into practical engineering workflows.
            </p>
            <p>
              As a dedicated fresher actively expanding my hands-on depth in Kubernetes and Jenkins,
              I am eager to join an engineering or security team in Bengaluru where I can contribute
              dependably, learn from experienced practitioners, and help safeguard modern cloud
              environments.
            </p>
          </motion.div>
        </div>

        {/* Engineering Pillars separated by clean hairline borders (no nested cards) */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-slate-200/80 pt-10 dark:border-slate-800/80 md:grid-cols-3">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2.5"
            >
              <span className="font-mono text-xs font-medium text-blue-600 dark:text-cyan-400">
                {pillar.index}
              </span>
              <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
