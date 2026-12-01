"use client";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Code2, Server, Cpu, BookOpen, Sparkles } from "lucide-react";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
import { TextEffect } from "@/components/motion-primitives/text-effect";

const skillCategories = [
  {
    name: "IA & développement augmenté",
    icon: Sparkles,
    featured: true,
    description:
      "L'IA comme outil de travail quotidien : savoir la piloter, l'outiller et l'intégrer dans une chaîne de production fiable.",
    skills: [
      "Claude Code",
      "Agents & sous-agents",
      "Prompt & context engineering",
      "Skills",
      "Hooks",
      "Serveurs MCP",
      "Revue de code assistée",
      "Automatisation de workflows",
    ],
  },
  {
    name: "Infrastructure & DevOps",
    icon: Server,
    description: "Mettre en production, automatiser et maintenir des services.",
    skills: ["CI/CD", "Webhooks de déploiement", "Docker", "Linux", "Nginx", "Proxmox", "VMware", "Cloudflare", "Shell"],
  },
  {
    name: "Développement",
    icon: Code2,
    description: "Les langages et frameworks que j'utilise au quotidien.",
    skills: ["Python", "C / C++", "TypeScript", "JavaScript", "PHP", "SQL", "React", "Next.js", "Laravel", "Node.js", "Git"],
  },
  {
    name: "Fondamentaux",
    icon: BookOpen,
    description: "Les bases théoriques qui permettent de comprendre, juger et corriger ce que l'on produit.",
    skills: [
      "Algorithmique",
      "Bases de données relationnelles",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Systèmes d'exploitation",
      "Programmation concurrente",
      "Réseaux",
      "Sécurité (CWE / CVE)",
      "Systèmes experts",
    ],
  },
  {
    name: "Électronique & fabrication",
    icon: Cpu,
    description: "La conception physique, un savoir-faire que l'IA ne remplace pas encore.",
    skills: ["Conception électronique", "KiCad", "Fusion", "Arduino", "ESP32 / ATtiny", "IoT", "Circuits souples", "Impression 3D / découpe"],
  },
];


const CardDecorator = ({ children }: { children: React.ReactNode }) => (
  <div className="mask-radial-from-40% mask-radial-to-60% relative mx-auto size-36 duration-200 [--color-border:color-mix(in_oklab,var(--color-white)15%,transparent)] group-hover:[--color-border:color-mix(in_oklab,var(--color-white)20%,transparent)]">
    <div
      aria-hidden
      className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[24px_24px] opacity-50"
    />
    <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-l border-t">{children}</div>
  </div>
);

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: 'blur(12px)',
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: {
        type: 'spring',
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
};

export default function SkillsSection() {
  return (
    <section className="py-16 md:py-32 bg-transparent" id="skills">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <TextEffect
            triggerOnView
            preset="fade-in-blur"
            speedSegment={0.3}
            as="h2"
            className="text-balance text-4xl font-semibold lg:text-5xl"
          >
            Compétences
          </TextEffect>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Une pratique tournée vers les outils de demain, adossée à des fondamentaux solides.
          </p>
        </div>
        <AnimatedGroup
          triggerOnView
          variants={{
            container: {
              visible: {
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.3,
                },
              },
            },
            ...transitionVariants,
          }}
        >
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category) => (
              <Card
                key={category.name}
                className={`group bg-black/30 backdrop-blur-sm transition-colors ${
                  category.featured
                    ? "md:col-span-2 border-primary/40 hover:border-primary/60"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <CardHeader className="pb-3">
                  <CardDecorator>
                    <category.icon className={`size-6 ${category.featured ? "text-primary" : ""}`} aria-hidden />
                  </CardDecorator>
                  <h3 className="mt-6 font-medium text-xl text-center">{category.name}</h3>
                  <p className="mx-auto max-w-md text-center text-sm text-muted-foreground">{category.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </AnimatedGroup>
      </div>
    </section>
  );
}
