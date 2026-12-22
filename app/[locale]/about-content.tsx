import Image from "next/image";
import { email } from "../portfolio";
import { ArrowOutward, GroupsOutlined } from "@mui/icons-material";
import { Link, Stack, Typography } from "@jlopvil/mui-kit";
import { Box, Button, Chip } from "@mui/material";
import { getLocale, getTranslations } from "next-intl/server";

type Job = {
  company: string;
  role: string;
  period: string;
  description: string;
};

async function CoverLetter() {
  const t = await getTranslations("About");
  const paragraphs = t.raw("coverLetter.paragraphs") as string[];

  return (
    <Box component="section" className="cover-letter">
      <Typography component="h2" sx={{ fontSize: 30, fontWeight: 800 }}>
        {t("coverLetter.title")}
      </Typography>
      {paragraphs.map((paragraph) => (
        <Typography
          key={paragraph}
          sx={{ color: "text.secondary", lineHeight: 1.7 }}
        >
          {paragraph}
        </Typography>
      ))}
      <Link href="mailto:jlopvil@gmail.com" sx={{ fontWeight: 700 }}>
        {t("coverLetter.contact")}
      </Link>
    </Box>
  );
}

async function TeamContact() {
  const t = await getTranslations("About");
  return (
    <section className="collab private-contact">
      {" "}
      <article>
        <div className="collab-heading">
          <GroupsOutlined />
          <h2>{t("teamTitle")}</h2>
        </div>
        <p>{t("teamText")}</p>
        <a
          href={`mailto:${email}?subject=${encodeURIComponent(t("teamSubject"))}&body=${encodeURIComponent(t("teamBody"))}`}
        >
          {t("teamAction")} <ArrowOutward fontSize="small" />
        </a>
      </article>
    </section>
  );
}

export async function AboutContent() {
  const t = await getTranslations("About");
  const locale = await getLocale();
  const resumePath = locale === "en" ? "javier-lopez-cv-en" : "javier-lopez-cv";
  const resumePdf = `/entrevista/material/${resumePath}.pdf`;
  const resumePreview = `/entrevista/material/${resumePath}-preview.png`;
  const jobs = t.raw("jobs") as Job[];
  const education = t.raw("educationItems") as string[];
  return (
    <Box id="sobre-mi" sx={{ py: { xs: 7, md: 10 } }}>
      <Typography
        sx={{
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: ".18em",
          textTransform: "uppercase",
          mb: 3,
        }}
      >
        {t("eyebrow")}
      </Typography>
      <Typography
        component="h1"
        sx={{
          fontSize: { xs: 48, md: 88 },
          fontWeight: 900,
          letterSpacing: "-.065em",
          lineHeight: 1,
          maxWidth: 1000,
          whiteSpace: "pre-line",
          mb: 5,
        }}
      >
        {t("title")}
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" },
          gap: { xs: 6, md: 10 },
          alignItems: "start",
        }}
      >
        <Stack spacing={6}>
          <Typography sx={{ fontSize: { xs: 19, md: 23 }, lineHeight: 1.6 }}>
            {t("intro")}
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: 17, md: 19 },
              lineHeight: 1.65,
              color: "text.secondary",
            }}
          >
            {t("independentWork")}
          </Typography>
          <TeamContact />
          <CoverLetter />
          <Box component="section">
            <Typography
              component="h2"
              sx={{ fontSize: 30, fontWeight: 800, mb: 3 }}
            >
              {t("experience")}
            </Typography>
            {jobs.map((job) => (
              <Box
                key={job.company}
                sx={{ borderTop: "1px solid var(--line)", py: 3 }}
              >
                <Typography
                  sx={{
                    fontFamily: "monospace",
                    color: "text.secondary",
                    mb: 1,
                  }}
                >
                  {job.period}
                </Typography>
                <Typography
                  component="h3"
                  sx={{ fontSize: 24, fontWeight: 800 }}
                >
                  {job.company}
                </Typography>
                <Typography sx={{ fontWeight: 700, mt: 0.5, mb: 1.5 }}>
                  {job.role}
                </Typography>
                <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                  {job.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Stack>
        <Stack spacing={5}>
          <Box>
            <Link
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("viewResume")}
              sx={{
                display: "block",
                border: "1px solid var(--ink)",
                bgcolor: "#fff",
                mb: 2,
              }}
            >
              <Image
                src={resumePreview}
                unoptimized
                alt={t("resumePreviewAlt")}
                width={848}
                height={1200}
                sizes="(max-width: 900px) 100vw, 40vw"
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            </Link>
            <Button
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              endIcon={<ArrowOutward />}
              sx={{
                bgcolor: "var(--acid)",
                color: "var(--ink)",
                border: "1px solid var(--ink)",
                px: 3,
                py: 1.5,
              }}
            >
              {t("viewResume")}
            </Button>
          </Box>
          <Box component="section">
            <Typography
              component="h2"
              sx={{ fontSize: 26, fontWeight: 800, mb: 2 }}
            >
              {t("skills")}
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Material UI",
                "Redux",
                "Zustand",
                "Node.js",
                "Ruby on Rails",
                "Prisma",
                "SQL",
                "Jest",
                "Testing Library",
                "Docker",
                "CI/CD",
              ].map((skill) => (
                <Chip
                  key={skill}
                  label={skill}
                  variant="outlined"
                  sx={{ borderRadius: 10 }}
                />
              ))}
            </Stack>
          </Box>
          <Box component="section">
            <Typography
              component="h2"
              sx={{ fontSize: 26, fontWeight: 800, mb: 2 }}
            >
              {t("education")}
            </Typography>
            {education.map((item) => (
              <Typography
                key={item}
                sx={{ mb: 2, lineHeight: 1.6, color: "text.secondary" }}
              >
                {item}
              </Typography>
            ))}
          </Box>
          <Box component="section">
            <Typography
              component="h2"
              sx={{ fontSize: 26, fontWeight: 800, mb: 2 }}
            >
              {t("languages")}
            </Typography>
            <Typography sx={{ color: "text.secondary", lineHeight: 1.6 }}>
              {t("languageDetail")}
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}
