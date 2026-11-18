import Link from "next/link";
import { notFound } from "next/navigation";
import { projectDetailStyles as s } from "@/public/dummyStyles";
import { getProjectBySlug, getAllProjectSlugs } from "@/lib/projects-data";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Youtube,
  Package,
} from "lucide-react";
import { BackgroundBeams } from "@/app/components/ui/background-beams";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className={s.pageContainer}>
      <div className={s.innerContainer}>
        <div className="mb-8">
          <Link href="/projects" className={s.backButton}>
            <ArrowLeft className={s.backIcon} />
            Volte para os Projetos
          </Link>
        </div>

        <div className={s.projectHeader}>
          <div className={s.headerFlex}>
            <div className={s.headerLeft}>
              <div className={s.titleContainer}>
                <h1 className={s.projectTitle}>{project.title}</h1>
                <span
                  className={`${s.statusBadge} ${
                    project.status === "online"
                      ? s.statusActive
                      : s.statusInactive
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <p className={s.projectDescription}>{project.description}</p>

              <div className={s.tagsContainer}>
                {project.tags.map((tag) => (
                  <span key={tag} className={s.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className={s.actionButtonsContainer}>
              {project.links.visit && (
                <Link
                  href={project.links.visit}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.visitButton}
                >
                  <ExternalLink className={s.buttonIcon} />
                  Visite o site
                </Link>
              )}
              {project.links.howIBuilt && (
                <Link
                  href={project.links.howIBuilt}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.secondaryButton}
                >
                  <Youtube className={s.buttonIcon} />
                  How i Build
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className={s.imageContainer}>
  {project.video ? (
    <video
      src={project.video}
      poster={project.image}
      className={s.projectImage}
      controls
      preload="metadata"
      autoPlay
      muted
      loop
      playsInline
    />
  ) : (
    <img
      src={project.image}
      alt={project.title}
      className={s.projectImage}
    />
  )}
</div>

        <div className={s.gridContainer}>
          <div className={s.mainContent}>
            <section>
              <h2 className={s.sectionTitle}>Visão Geral do Projeto</h2>
              <div className={s.prose}>
                <p className={s.proseText}>{project.detailedDescription}</p>
              </div>
            </section>

            <section>
              <h2 className={s.sectionTitle}>Aprendizagem</h2>
              <div className={s.learningOutcomesGrid}>
                {project.learningOutcomes.map((outcome, idx) => (
                  <div key={idx} className={s.learningOutcomeCard}>
                    <div className={s.learningOutcomeNumber}>
                      <span className={s.learningOutcomeText}>{idx + 1}</span>
                    </div>
                    <span className={s.learningOutcomeText}>{outcome}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className={s.sidebar}>
            <section>
              <h3 className={s.sidebarSectionTitle}>Utilidades</h3>
              <div className={s.techStackContainer}>
                {project.techStack.map((tech) => (
                  <span key={tech} className={s.techStackItem}>
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className={s.sidebarSectionTitle}>Links do projeto</h3>
              <div className={s.linksContainer}>
                {project.links.github && (
                  <a
                    href={project.links.github}
                    rel="noopener noreferrer"
                    target="_blank"
                    className={s.linkCard}
                  >
                    <Github className={s.linkIcon} />
                    <span className={s.linkText}>Github</span>
                  </a>
                )}
                {project.links.visit && (
                  <a
                    href={project.links.visit}
                    rel="noopener noreferrer"
                    target="_blank"
                    className={s.linkCard}
                  >
                    <ExternalLink className={s.linkIcon} />
                    <span className={s.linkText}>Prévia</span>
                  </a>
                )}
                {project.links.pypi && (
                  <a
                    href={project.links.pypi}
                    rel="noopener noreferrer"
                    target="_blank"
                    className={s.linkCard}
                  >
                    <Package className={s.linkIcon} />
                    <span className={s.linkText}>Pypi Package</span>
                  </a>
                )}
                {project.links.youtube && (
                  <a
                    href={project.links.youtube}
                    rel="noopener noreferrer"
                    target="_blank"
                    className={s.linkCard}
                  >
                    <Youtube className={s.linkIcon} />
                    <span className={s.linkText}>Video Tutorial</span>
                  </a>
                )}
              </div>
            </section>
            <section className={s.sidebarSection}>
              <h3 className={s.sidebarSectionTitle}>Informações do Projeto</h3>
              <div className={s.projectInfoContainer}>
                <div>
                  <p className={s.projectInfoLabel}>Autor</p>
                  <div className={s.authorContainer}>
                    <img
                      src={project.authorAvatar}
                      alt={project.author}
                      className={s.authorAvatar}
                    ></img>
                    <p className={s.authorName}>{project.author}</p>
                  </div>
                </div>
                <div>
                  <p className={s.projectInfoLabel}>Status</p>
                  <p className={s.projectInfoText}>{project.status}</p>
                </div>
                <div>
                  <p className={s.projectInfoLabel}>Categoria</p>
                  <p className={s.projectInfoText}>{project.tags[0]}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <BackgroundBeams />
    </div>
  );
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function gerenateMeteData({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title} - Sa surf`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [
        {
          url: project.image,
          alt: project.title,
        },
      ],
    },
  };
}
