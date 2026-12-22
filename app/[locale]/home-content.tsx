"use client";

import { useState } from "react";
import {
  ArrowOutward,
  ArrowDownward,
  NorthEast,
  ContentCopy,
  Check,
  CodeRounded,
} from "@mui/icons-material";
import { Link, Stack, Typography } from "@jlopvil/mui-kit";
import { Chip } from "@mui/material";
import { useTranslations } from "next-intl";
import { email, portfolioOwner } from "../portfolio";
import { projects, featuredProject } from "../projects";
import ProjectPreview from "./project-preview";

export function HeroSection() {
  const t = useTranslations("Home");
  return (
    <section className="portfolio-hero">
      <div className="hero-copy">
        <div className="hero-eyebrow">
          <span className="status-dot" aria-hidden="true" />
          {t("location")}
        </div>
        <h1>{portfolioOwner}</h1>
        <p className="hero-role">{t("role")}</p>
        <p className="hero-description">{t("heroDescription")}</p>
        <div className="hero-actions">
          <a className="primary-action" href="#contacto">
            {t("footerTitle")} <ArrowDownward fontSize="small" />
          </a>
          <a href="#proyectos">
            {t("viewWork")} <ArrowDownward fontSize="small" />
          </a>
        </div>
      </div>
      <a
        className="hero-feature"
        href={featuredProject.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="hero-feature-copy">
          <span>{t("featuredProject")}</span>
          <strong>{featuredProject.title}</strong>
          <span>{t("featureDetail")}</span>
        </span>
        <span className="hero-feature-arrow" aria-hidden="true">
          <ArrowOutward />
        </span>
      </a>
    </section>
  );
}

function Collaboration() {
  const t = useTranslations("Home");
  const [status, setStatus] = useState<"copied" | "manual" | null>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <section id="contacto" className="collab" aria-label={t("contact")}>
      <article>
        <div className="collab-heading">
          <CodeRounded />
          <h2>{t("projectTitle")}</h2>
        </div>
        <p>{t("projectText")}</p>
        <a
          href={`mailto:${email}?subject=${encodeURIComponent(t("projectSubject"))}&body=${encodeURIComponent(t("projectBody"))}`}
        >
          {t("projectAction")} <ArrowOutward fontSize="small" />
        </a>
      </article>
      <div className="direct-contact">
        <a href={`mailto:${email}`}>{email}</a>
        <button type="button" onClick={copyEmail}>
          {status === "copied" ? <Check /> : <ContentCopy />}
          <span aria-live="polite">{t(status ?? "copy")}</span>
        </button>
      </div>
    </section>
  );
}

function ProjectArticle({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const t = useTranslations("Home");
  return (
    <article
      className="project-card"
      style={
        {
          "--project-tone": project.tone,
          animationDelay: `${index * 45}ms`,
        } as React.CSSProperties
      }
    >
      <Link
        underline="none"
        className="project-image"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("openProject", { title: project.title })}
      >
        <div aria-hidden="true">
          <ProjectPreview type={project.preview} tone={project.tone} />
        </div>
        <span className="project-open">
          <NorthEast fontSize="small" />
        </span>
      </Link>
      <div className="project-body">
        <div className="project-eyebrow">
          <span>{t(`projects.${project.id}.eyebrow`)}</span>
        </div>
        <Typography
          component="h3"
          sx={{
            fontSize: { xs: 29, md: 34 },
            fontWeight: 800,
            letterSpacing: "-.055em",
            lineHeight: 1.08,
          }}
        >
          {project.title}
        </Typography>
        <p>{t(`projects.${project.id}.description`)}</p>
        <Stack
          direction="row"
          flexWrap="wrap"
          gap={0.75}
          sx={{ mt: "auto", mb: 2 }}
        >
          {project.tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={{ bgcolor: "#f0f0eb", fontSize: 11, fontWeight: 700 }}
            />
          ))}
        </Stack>
        <Link
          className="project-visit"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          underline="none"
        >
          {t("visitProject")}
          <NorthEast fontSize="small" />
        </Link>
      </div>
    </article>
  );
}

function ProjectsSection() {
  const t = useTranslations("Home");
  const [filter, setFilter] = useState("all");
  const visibleProjects = projects.filter(
    (project) => filter === "all" || project.category === filter,
  );
  return (
    <section id="proyectos" className="projects-section">
      <div className="projects-heading">
        <h2>{t("selectedWork")}</h2>
        <p>{t("workIntro")}</p>
      </div>
      <div
        className="project-filters"
        role="group"
        aria-label={t("filterLabel")}
      >
        {["all", "apps", "web", "tools"].map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {t(`filters.${category}`)}
            <span>
              {category === "all"
                ? projects.length
                : projects.filter((project) => project.category === category)
                    .length}
            </span>
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        {t("resultCount", { count: visibleProjects.length })}
      </span>
      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <ProjectArticle key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export function HomeContent() {
  return (
    <>
      <HeroSection />
      <Collaboration />
      <ProjectsSection />
    </>
  );
}
