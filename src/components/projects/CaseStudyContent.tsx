import type { Project } from "@/data/projects";
import { ArchitectureList } from "./ArchitectureList";
import { CaseList, CaseSection } from "./CaseBlocks";
import {
  OrquestraArchitectureFigure,
  OrquestraConcurrencyFigure,
  OrquestraSchedulingFigure,
} from "./diagrams/OrquestraDiagrams";
import {
  FalaFatecArchitectureFigure,
  FuraFilaOrderTransactionFigure,
  NaymiEditorialFlowFigure,
  SentinelaReviewFlowFigure,
} from "./diagrams/ComplementaryDiagrams";
import { FinWiseArchitectureFigure, FinWiseGoalDepositFigure } from "./diagrams/FinWiseDiagrams";
import {
  SinalizaArchitectureFigure,
  SinalizaGovernanceFigure,
  SinalizaVisionComparisonFigure,
} from "./diagrams/SinalizaDiagrams";

function contributionText(project: Project) {
  return project.caseStudy?.contribution ?? project.caseStudy?.role;
}

function hasUsefulCaseStudyContent(project: Project) {
  const study = project.caseStudy;
  if (!study) return false;
  return Object.values(study).some((value) =>
    Array.isArray(value) ? value.length > 0 : Boolean(value),
  );
}

export function CaseStudyFull({ project }: { project: Project }) {
  const study = project.caseStudy;
  if (!study || !hasUsefulCaseStudyContent(project)) return <CaseSection label="Visão geral" text={project.fullDescription} />;

  return (
    <>
      <CaseSection label="Resumo" text={study.summary} />
      <CaseSection label="Contexto" text={study.context} />
      <CaseSection label="Problema" text={study.problem} />
      <CaseSection label="Meu papel" text={contributionText(project)} />
      <CaseList label="Decisões" items={study.decisions} />
      <CaseList label="Desafios" items={study.challenges} />
      <CaseSection label="Solução" text={study.solution} />
      <CaseSection label="Resultado" text={study.result} />
      <CaseList label="Evidências" items={study.evidence} />
      <CaseSection label="Estado atual" text={study.currentState} />
      <CaseList label="Limitações" items={study.limitations} />
      <CaseList label="Aprendizados" items={study.learnings} />
      <CaseList label="Possibilidades de evolução" items={study.future} />
    </>
  );
}

export function CaseStudyBeforeGallery({ project }: { project: Project }) {
  const study = project.caseStudy;
  if (!study || !hasUsefulCaseStudyContent(project)) return <CaseSection label="Visão geral" text={project.fullDescription} />;

  return (
    <>
      <CaseSection label="Resumo" text={study.summary} />
      <CaseSection label="Contexto" text={study.context} />
      <CaseSection label="Problema" text={study.problem} />
      <CaseSection label="Meu papel" text={contributionText(project)} />
      <CaseSection label="Solução" text={study.solution} />
      {project.slug === "orquestra-queue-system" && <OrquestraArchitectureFigure />}
      {project.slug === "sinaliza" && <SinalizaArchitectureFigure />}
      {project.slug === "finwise" && <FinWiseArchitectureFigure />}
      {project.slug === "fala-fatec" && <FalaFatecArchitectureFigure />}
      {project.slug === "furafila-digital" && <FuraFilaOrderTransactionFigure />}
      {project.slug === "naymi-blog" && <NaymiEditorialFlowFigure />}
    </>
  );
}

export function ProjectTechnicalFigure({ project }: { project: Project }) {
  if (project.technicalFigure === "sentinela-review-flow") return <SentinelaReviewFlowFigure />;
  return null;
}

export function CaseStudyAfterGallery({ project }: { project: Project }) {
  const study = project.caseStudy;
  if (!study) return null;

  return (
    <>
      {project.slug === "orquestra-queue-system" && <OrquestraSchedulingFigure />}
      {project.slug === "sinaliza" && <SinalizaVisionComparisonFigure />}
      {project.slug === "finwise" && <FinWiseGoalDepositFigure />}
      <CaseList label="Decisões" items={study.decisions} />
      {project.slug === "orquestra-queue-system" && <OrquestraConcurrencyFigure />}
      {project.slug === "sinaliza" && <SinalizaGovernanceFigure />}
      <CaseList label="Desafios" items={study.challenges} />
      <CaseSection label="Resultado" text={study.result} />
      <CaseList label="Evidências" items={study.evidence} />
      <CaseSection label="Estado atual" text={study.currentState} />
      <CaseList label="Limitações" items={study.limitations} />
      <CaseList label="Aprendizados" items={study.learnings} />
      <CaseList label="Possibilidades de evolução" items={study.future} />
    </>
  );
}

export function ProjectCaseTail({ project }: { project: Project }) {
  return (
    <>
      {project.features.length > 0 && (
        <CaseList label="O que foi construído" items={project.features} />
      )}
      <ArchitectureList items={project.architecture} />
      <section>
        <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-text-muted">Stack</h2>
        <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-text-secondary">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </section>
    </>
  );
}
