import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "@/services/api";
import { resolveMediaUrl } from "@/utils";
import { Button } from "@/components/ui/Button";
import { BlurText, FadeInView, TiltSpotlightCard } from "@/components/animations/MotionPrimitives";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  Users,
  Compass,
  Mail,
  Zap,
  Lock,
  Workflow,
  Eye,
  Rocket,
  ChevronRight,
  Coffee,
  Award,
  Laptop,
  HeartHandshake,
  Target,
} from "lucide-react";

// ============================================================================
// 1. DATA: CORE PERFORMANCE METRICS
// ============================================================================
const HERO_STATS = [
  { value: "50+", label: "Projects Completed", sub: "Production digital systems" },
  { value: "100%", label: "Client Satisfaction", sub: "Verified delivery record" },
  { value: "5+", label: "Years Experience", sub: "Enterprise & startup engineering" },
  { value: "24/7", label: "Dedicated Support", sub: "Always-on technical operations" },
];

// ============================================================================
// 2. DATA: PEOPLE BEHIND OUR SUCCESS (TEAM ROSTER)
// Sourced strictly from verified official team records
// ============================================================================
interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "mohanraj",
    name: "Mohanraj",
    role: "Team Lead",
    image: "/assets/team/mohanraj-lead.png?v=portrait",
  },
  {
    id: "aravindhan",
    name: "Aravindhan",
    role: "Developer",
    image: "/assets/team/aravindhan.png?v=portrait",
  },
  {
    id: "vinodh",
    name: "Vinodh",
    role: "Developer",
    image: "/assets/team/vinodh.png?v=portrait",
  },
  {
    id: "nithya-sree",
    name: "Nithya Sree",
    role: "Social Media Management",
    image: "/assets/team/nithya-sree.png?v=portrait",
  },
  {
    id: "arivanandham",
    name: "Arivanandham",
    role: "Video Editing",
    image: "/assets/team/arivanandham.png?v=portrait",
  },
  {
    id: "mohamed-anas",
    name: "Mohamed Anas",
    role: "Multimedia",
    image: "/assets/team/mohamed-anas.png?v=portrait",
  },
];

// ============================================================================
// 3. DATA: HOW WE WORK (4-STEP PROCESS)
// ============================================================================
interface ProcessStep {
  num: string;
  icon: React.ElementType;
  title: string;
  desc: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    icon: Compass,
    title: "Understand Your Goals",
    desc: "We listen closely, clarify your needs, and define what success looks like.",
  },
  {
    num: "02",
    icon: Workflow,
    title: "Plan the Right Approach",
    desc: "We shape a practical strategy with clear priorities, scope, and technical direction.",
  },
  {
    num: "03",
    icon: Cpu,
    title: "Create and Collaborate",
    desc: "We design, build, and refine the solution with your feedback throughout.",
  },
  {
    num: "04",
    icon: Rocket,
    title: "Launch and Support",
    desc: "We deliver confidently and stay available to help things run smoothly.",
  },
];



// ============================================================================
// MAIN COMPONENT
// ============================================================================
export function AboutPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(TEAM_MEMBERS);
  const [founder, setFounder] = useState({
    name: "John Charles",
    title: "Founder and CEO",
    quote:
      "Building a team where thoughtful ideas, bold creativity, and dependable execution come together to create work that matters.",
    photoUrl: "/assets/team/john-founder.jpg",
  });

  useEffect(() => {
    api
      .get("/team")
      .then((res) => {
        if (res.data?.success && Array.isArray(res.data.members) && res.data.members.length > 0) {
          setTeamMembers(
            res.data.members.map((m: any) => ({
              id: m._id,
              name: m.fullName,
              role: m.designation,
              image: resolveMediaUrl(m.photoUrl) || "/assets/team/mohanraj-lead.png?v=portrait",
            }))
          );
        }
      })
      .catch(() => {
        // Fallback to static TEAM_MEMBERS if API is unreachable
      });

    api
      .get("/settings")
      .then((res) => {
        const s = res.data?.settings;
        if (s) {
          setFounder({
            name: s.founderName || "John Charles",
            title: s.founderTitle || "Founder and CEO",
            quote:
              s.founderQuote ||
              "Building a team where thoughtful ideas, bold creativity, and dependable execution come together to create work that matters.",
            photoUrl: resolveMediaUrl(s.founderPhotoUrl) || "/assets/team/john-founder.jpg",
          });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="relative pt-20 sm:pt-24 pb-20 font-sans bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-200 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-35 dark:opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      {/* ==================================================================== */}
      {/* 1. HERO SECTION: EDITORIAL & BOLD                                   */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-12 sm:pb-16">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-250 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>ABOUT US • THE DREAM ZONE COLLECTIVE</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-black dark:text-white leading-[1.04]">
            Architecting Tomorrow&apos;s
            <br />
            <span className="text-zinc-400 dark:text-zinc-500">
              Digital Infrastructure.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl font-sans text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            JAC MediaLand IT Solutions is a multidisciplinary software studio.
            We engineer high-performance web applications, native mobile systems,
            and scalable digital products that help businesses scale with zero compromise.
          </p>

          {/* Action Buttons */}
          <div className="flex items-center justify-center pt-2">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-7"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Start a Conversation
            </Button>
          </div>
        </div>

        {/* 4 Metric Bento Cards */}
        <div className="mt-14 pt-10 border-t border-zinc-200 dark:border-zinc-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-5 sm:p-6 rounded-2xl border border-zinc-250 dark:border-zinc-850 bg-zinc-50/60 dark:bg-zinc-950/80 transition-all duration-300 hover:border-black dark:hover:border-white"
              >
                <div className="text-3xl sm:text-4xl font-heading font-extrabold text-black dark:text-white tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-heading font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                  {stat.label}
                </div>
                <div className="text-[11px] font-sans text-zinc-500 dark:text-zinc-400">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 2. PURPOSE, MISSION & CLIENT COMMITMENT                             */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800">
        {/* Centered Editorial Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-250 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>THE DREAM ZONE ETHOS • MISSION &amp; VALUES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.08]">
            Built on Integrity &amp; Execution<span className="text-zinc-400 dark:text-zinc-600">.</span>
          </h2>
          <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            We partner with businesses to engineer dependable software, functional web platforms, and result-oriented digital solutions with precision, speed, and accountability.
          </p>
        </div>

        {/* 3 High-Impact Cards: Mission, Vision, and Client Commitment */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {/* Card 1: Our Mission */}
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/80 p-8 sm:p-9 flex flex-col justify-between space-y-6 hover:border-black dark:hover:border-zinc-500 transition-all duration-300 shadow-xs">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-semibold">
                  OUR MISSION
                </span>
              </div>

              <h3 className="text-2xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                Reliable Digital Engineering
              </h3>

              <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                To engineer stable, modern, and search-optimized digital solutions that empower businesses to establish authority, streamline everyday operations, and connect meaningfully with customers.
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-850 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-sans text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Responsive Web &amp; Mobile Systems</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Clean Architecture &amp; Fast Load Times</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Long-Term Code Maintainability</span>
              </div>
            </div>
          </div>

          {/* Card 2: Our Vision */}
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/80 p-8 sm:p-9 flex flex-col justify-between space-y-6 hover:border-black dark:hover:border-zinc-500 transition-all duration-300 shadow-xs">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-semibold">
                  OUR VISION
                </span>
              </div>

              <h3 className="text-2xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                The DREAM ZONE Standard
              </h3>

              <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                To be the most trusted IT solutions partner recognized for technical excellence, clean execution, transparent communication, and consistent digital delivery across every client milestone.
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-850 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-sans text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                <span>Trusted by Startups &amp; Enterprises</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                <span>Zero Compromise on Software Quality</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                <span>End-to-End Digital Transformation</span>
              </div>
            </div>
          </div>

          {/* Card 3: Client Commitment */}
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/80 p-8 sm:p-9 flex flex-col justify-between space-y-6 hover:border-black dark:hover:border-zinc-500 transition-all duration-300 shadow-xs">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-semibold">
                  OUR COMMITMENT
                </span>
              </div>

              <h3 className="text-2xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                Direct Partnership &amp; Support
              </h3>

              <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                We believe in genuine, long-term relationships with our clients. We offer direct access to active developers, clear delivery schedules, and dedicated support to keep your platforms running smoothly.
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-850 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-sans text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Direct Lead Developer Communication</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Transparent Milestone Estimates</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Dedicated Post-Launch Maintenance</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Clean Editorial Culture Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {/* Pillar 1 */}
          <div className="p-5 sm:p-6 rounded-2xl border border-zinc-250 dark:border-zinc-850 bg-zinc-50/70 dark:bg-zinc-950/80 transition-all duration-300 hover:border-black dark:hover:border-white flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Workflow className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                ALIGNMENT
              </span>
            </div>
            <div>
              <h4 className="text-sm font-heading font-bold text-black dark:text-white mb-1">
                Client-First Strategy
              </h4>
              <p className="text-xs font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                We take time to deeply understand your business workflows and target customers before writing a single line of code.
              </p>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="p-5 sm:p-6 rounded-2xl border border-zinc-250 dark:border-zinc-850 bg-zinc-50/70 dark:bg-zinc-950/80 transition-all duration-300 hover:border-black dark:hover:border-white flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                INTEGRITY
              </span>
            </div>
            <div>
              <h4 className="text-sm font-heading font-bold text-black dark:text-white mb-1">
                100% In-House Craft
              </h4>
              <p className="text-xs font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Zero outsourcing. Every line of React, Node, and database architecture is built and reviewed directly by our in-house team.
              </p>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="p-5 sm:p-6 rounded-2xl border border-zinc-250 dark:border-zinc-850 bg-zinc-50/70 dark:bg-zinc-950/80 transition-all duration-300 hover:border-black dark:hover:border-white flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                DELIVERY
              </span>
            </div>
            <div>
              <h4 className="text-sm font-heading font-bold text-black dark:text-white mb-1">
                Transparent Milestones
              </h4>
              <p className="text-xs font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Structured stage reviews, scheduled demonstrations, and continuous updates so you have full visibility into progress.
              </p>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="p-5 sm:p-6 rounded-2xl border border-zinc-250 dark:border-zinc-850 bg-zinc-50/70 dark:bg-zinc-950/80 transition-all duration-300 hover:border-black dark:hover:border-white flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                CONTINUITY
              </span>
            </div>
            <div>
              <h4 className="text-sm font-heading font-bold text-black dark:text-white mb-1">
                Reliable Post-Launch SLA
              </h4>
              <p className="text-xs font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Proactive maintenance, performance tuning, and dependable ongoing technical support as your user base expands.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 3. WHAT SETS US APART                                                */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-t border-zinc-200 dark:border-zinc-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column Studio Image */}
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-zinc-250 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-sm dark:shadow-none">
            <div className="relative aspect-[16/12] overflow-hidden">
              <img
                src="/assets/services/agency-studio.jpg?v=colorful"
                alt="JAC MediaLand Studio Team"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column Pillars */}
          <div className="lg:col-span-7 space-y-7">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                What Sets Us Apart
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-250 dark:border-zinc-850">
                <Cpu className="w-5 h-5 text-black dark:text-white mb-2" />
                <h4 className="text-sm font-heading font-bold text-black dark:text-white mb-1">
                  Clean Architecture
                </h4>
                <p className="text-xs font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Modular, type-safe full-stack code bases structured for scalable maintenance.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-250 dark:border-zinc-850">
                <ShieldCheck className="w-5 h-5 text-black dark:text-white mb-2" />
                <h4 className="text-sm font-heading font-bold text-black dark:text-white mb-1">
                  Security & Speed
                </h4>
                <p className="text-xs font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Strict CORS, header policies, sub-second responses, and SSL-only routing.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-250 dark:border-zinc-850">
                <Layers className="w-5 h-5 text-black dark:text-white mb-2" />
                <h4 className="text-sm font-heading font-bold text-black dark:text-white mb-1">
                  Systematic Design
                </h4>
                <p className="text-xs font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Reusable component tokens tested across mobile, tablet, and high-res desktops.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-250 dark:border-zinc-850">
                <Sparkles className="w-5 h-5 text-black dark:text-white mb-2" />
                <h4 className="text-sm font-heading font-bold text-black dark:text-white mb-1">
                  Direct Delivery
                </h4>
                <p className="text-xs font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Direct collaboration with dedicated engineers from kickoff to production rollout.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. PEOPLE BEHIND OUR SUCCESS (EXACT BRAND REPLICATION)               */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800">
        {/* Centered Editorial Header Matching Screenshot */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="text-[11px] font-mono font-bold tracking-[0.2em] text-zinc-500 uppercase mb-3">
            LEADERSHIP &amp; TEAM
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-tight mb-4">
            People Behind Our Success
          </h2>
          <p className="text-sm sm:text-base font-sans text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Purposeful leadership and a committed team working together to create
            meaningful digital experiences.
          </p>
        </div>

        {/* Founder Spotlight Card — Exactly Replicating Screenshot Layout */}
        <div className="mb-20 rounded-[28px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black shadow-xl dark:shadow-none overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Edge-to-Edge Full-Bleed Founder Photo */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] bg-black overflow-hidden group">
            <img
              src={founder.photoUrl}
              alt={`${founder.name}, ${founder.title} of JAC MediaLand`}
              className="w-full h-full object-cover object-[center_30%] block transition-transform duration-700 group-hover:scale-[1.02]"
            />
            {/* Gradient overlay to seamlessly merge photo into right panel */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/40 pointer-events-none" />

            <span className="absolute bottom-5 left-5 text-[9px] font-mono font-bold tracking-[0.15em] uppercase text-white bg-black/80 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full z-10">
              FOUNDER SPOTLIGHT
            </span>
          </div>

          {/* Right: Founder Details & Quote on Light/Off-White Background */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] dark:from-zinc-950 dark:to-black p-8 sm:p-10 lg:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-zinc-200 dark:border-zinc-800">
            <div>
              {/* Founder & CEO Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/90 text-[10.5px] font-mono font-bold tracking-wider uppercase text-black dark:text-white shadow-sm w-fit mb-6">
                <Award className="w-3.5 h-3.5 text-black dark:text-white" />
                <span>FOUNDER &amp; CEO</span>
              </div>

              {/* Eyebrow */}
              <p className="text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-zinc-500 dark:text-zinc-400 mb-2">
                LEADING THE VISION BEHIND JAC MEDIALAND
              </p>

              {/* Huge Name in Heading Font */}
              <h3 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-black dark:text-white tracking-tight uppercase leading-[0.98] mb-2">
                {founder.name.split(" ").map((part, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <br />}
                    {part}
                  </React.Fragment>
                ))}
              </h3>

              <p className="text-xs sm:text-sm font-sans font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-6">
                {founder.title}
              </p>

              {/* Quote */}
              <p className="italic text-sm sm:text-base font-sans text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6">
                &ldquo;{founder.quote}&rdquo;
              </p>
            </div>

            {/* Signature */}
            <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-black dark:bg-white" />
              <span className="font-heading font-extrabold text-xs tracking-wider text-black dark:text-white uppercase">
                JAC MediaLand
              </span>
            </div>
          </div>
        </div>

        {/* Our Team Sub-Header exactly matching screenshot */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="text-[11px] font-mono font-bold tracking-[0.2em] text-zinc-500 uppercase mb-3">
            OUR TEAM
          </div>
          <h3 className="text-3xl sm:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-tight mb-3">
            <BlurText text="Meet the people who make" />
            <br />
            <BlurText text="it happen." delay={0.2} />
          </h3>
          <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400">
            Different strengths, one shared commitment to excellent work.
          </p>
        </div>

        {/* Symmetrical Team Roster Grid exactly matching user screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {teamMembers.map((member, idx) => (
            <FadeInView key={member.id} delay={idx * 0.06}>
              <TiltSpotlightCard className="rounded-2xl">
                <div className="group rounded-2xl border border-zinc-800 bg-[#1E1E21] overflow-hidden shadow-lg hover:shadow-2xl hover:border-zinc-600 transition-all duration-300">
                  {/* Photo area with natural black studio portrait */}
                  <div className="relative aspect-[4/5] bg-black overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Card Copy styled exactly matching user screenshot (Dark background with white name and gray role) */}
                  <div className="p-4 sm:p-5 bg-[#1E1E21] border-t border-zinc-800/60">
                    <h4 className="font-heading font-extrabold text-base sm:text-lg lg:text-xl text-white tracking-tight leading-snug">
                      {member.name}
                    </h4>
                    <div className="text-xs sm:text-[13px] font-sans font-medium text-zinc-400 mt-1">
                      {member.role}
                    </div>
                  </div>
                </div>
              </TiltSpotlightCard>
            </FadeInView>
          ))}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. HOW WE WORK: CLEAN 4-STEP PROCESS                                 */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>OUR PROCESS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.08] text-center">
            How We Work.
          </h2>
          <p className="text-sm sm:text-base font-sans text-zinc-600 dark:text-zinc-400 mt-3 max-w-xl mx-auto leading-relaxed text-center">
            A clear, collaborative path that turns your ideas into dependable digital experiences.
          </p>
        </div>

        {/* 4 Clean Minimal Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="group relative rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#121214] p-6 sm:p-7 flex flex-col overflow-hidden shadow-xs hover:shadow-xl hover:border-black dark:hover:border-zinc-400 transition-all duration-300 hover:-translate-y-1 before:absolute before:top-0 before:left-0 before:w-full before:h-[2px] before:bg-black dark:before:bg-white before:scale-x-0 group-hover:before:scale-x-100 before:transition-transform before:duration-300 before:origin-left"
              >
                {/* Top: Icon + Number */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-black dark:text-white shadow-xs group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 dark:text-zinc-500 group-hover:text-black dark:group-hover:text-white transition-colors duration-300">
                    {step.num}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-lg text-black dark:text-white tracking-tight mb-2 leading-snug">
                  {step.title}
                </h3>

                {/* Concise Description */}
                <p className="text-xs sm:text-[13px] font-sans text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      {/* ==================================================================== */}
      {/* 6. FINAL STUDIO CALL TO ACTION                                       */}
      {/* ==================================================================== */}
      <section className="relative border-t border-zinc-200 dark:border-zinc-900 py-16 sm:py-24 bg-zinc-50/80 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl sm:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight uppercase leading-[1.05]">
              Ready to Build Your
              <br />
              Dream Zone?
            </h2>

            <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Connect directly with our engineering and strategy leadership.
              We provide upfront technical scoping, architectural feasibility analysis,
              and live system demonstrations.
            </p>

            <div className="flex items-center justify-center pt-2">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-8"
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
              >
                Schedule Technical Discovery
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
