import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ClipReveal, ScrollReveal } from './Reveal';

const ABOUT_BLOCKS = [
  {
    lead: 'Passionate about building useful digital experiences — from clean code to human-centered interfaces.',
    body: 'I am studying Web Programming at Passerelles Numériques Cambodia (2025 – Present), where I turn curiosity into working full-stack applications across HTML5, CSS3, JavaScript, TypeScript, Vue.js, React.js, Tailwind CSS, PHP, Laravel, and Node.js.',
  },
  {
    lead: 'Reliable software comes from pairing clean UI with disciplined backend architecture.',
    body: 'Across projects like the Student Leave Management System, Mr. Fixer, and the Event Registration System, I have built normalized MySQL schemas, Redis-backed APIs, and thoroughly verified features through Postman and hands-on QA testing.',
  },
  {
    lead: 'Strong engineering is a team sport built on clarity and continuous learning.',
    body: 'Whether leading sprint planning for our Expense Tracker team or collaborating with designers and engineers through Git, GitHub, Jira, and Figma, I break down complex bugs methodically and adapt fast to deliver on schedule.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-neutral-200/80 bg-[#FAFAFA] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <ScrollReveal>
          <h2
            className="font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-medium leading-[0.98] tracking-[-0.03em]"
            style={{ textWrap: 'balance' }}
          >
            <span className="block text-[#7C7C7C]">A thoughtful approach</span>
            <span className="block text-[#171717]">to full stack engineering.</span>
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 md:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <ClipReveal>
              <div className="group relative overflow-hidden rounded-2xl bg-[#EAE8E3] shadow-[0_24px_60px_rgba(0,0,0,0.14)]">
                <div className="aspect-[4/4.6] w-full overflow-hidden">
                  <img
                    src={PROFILE.heroImage}
                    alt={PROFILE.heroImageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Tha Darinhil on GitHub"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                  {PROFILE.linkedinUrl && (
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Tha Darinhil on LinkedIn"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.querySelector('#contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    aria-label="Send an email to Tha Darinhil"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </ClipReveal>

            <ScrollReveal delay={0.1} className="mt-5">
              <p className="font-display text-2xl font-medium tracking-tight text-[#171717]">
                {PROFILE.name}
              </p>
              <p className="mt-1 text-sm text-[#737373]">
                {PROFILE.role.toLowerCase()}, {PROFILE.location.toLowerCase()}
              </p>
              <p className="mt-1 text-xs text-[#8A8A8A]">
                {PROFILE.educationSchool} · {PROFILE.educationDegree} ({PROFILE.educationPeriod})
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.12} className="space-y-6 lg:col-span-7 lg:pt-1">
            {ABOUT_BLOCKS.map((block) => (
              <div key={block.lead} className="space-y-4">
                <p className="font-display text-[17px] font-semibold leading-[1.45] tracking-[-0.01em] text-[#171717]">
                  {block.lead}
                </p>
                <p className="text-[16px] leading-[1.65] text-[#2B2B2B]">
                  {block.body}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
