import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, ClipboardList, Layers3, Target } from 'lucide-react';

type Unit = {
  classNumber: number;
  classTitle: string;
  condition?: string;
  sourceCourse?: string;
  sourceModule?: string;
  sourceContents?: string[];
  skills?: string[];
  learningGoals?: string[];
  finalProduct?: string;
  studentActivity?: string;
  evidence?: string[];
  materials?: string[];
  teacherPrep?: string[];
  guidingQuestions?: string[];
  commonDifficulties?: { problem: string; intervention: string }[];
  differentiation?: string[];
  extension?: string;
  vocabulary?: { term: string; meaning: string }[];
  theory?: { title: string; explanation: string; example: string }[];
  safetyNote?: string;
  careNote?: string;
};
type SourceCourse = {
  id: string;
  name: string;
  levelTitle?: string;
  purpose: string;
  outcome: string;
  summary?: string;
  stages: string[];
  units: Unit[];
};
type CourseView = {
  id: string;
  label: string;
  sourceId: string;
  description: string;
  stageNames?: string[];
};
export const courseViews: CourseView[] = [
  { id: 'scratch-ia', label: 'Scratch e IA', sourceId: 'kick-off-3', description: 'Programación con bloques, fundamentos de IA y modelos en Scratch.', stageNames: ['FUNDAMENTOS DE PROGRAMACIÓN E IA', 'MACHINE LEARNING EN SCRATCH'] },
  { id: 'web-1', label: 'Web 01', sourceId: 'web-1', description: 'Fundamentos de HTML y CSS para crear las primeras páginas web.', stageNames: ['HTML DESDE CERO', 'CSS BÁSICO'] },
  { id: 'web-2', label: 'Web 02', sourceId: 'web-2', description: 'Diseños con Grid, fundamentos de JavaScript e interactividad.', stageNames: ['DISEÑOS CON GRID', 'PRIMEROS PASOS EN JAVASCRIPT', 'JAVASCRIPT: EVENTOS E INTERACCIÓN'] },
  { id: 'git-basico', label: 'Git y trabajo en equipo', sourceId: 'herramientas-del-desarrollador', description: 'Control de versiones, publicación de un sitio y presentación de la demo.', stageNames: ['GIT BÁSICO Y TRABAJO EN EQUIPO', 'PUBLICACIÓN Y DEMO'] },
  { id: 'python-i', label: 'Python I', sourceId: 'senior-tracks-1', description: 'Introducción a Python y estructuras de datos.', stageNames: ['INTRODUCCIÓN A PYTHON', 'ESTRUCTURAS DE DATOS EN PYTHON'] },
  { id: 'python-intro', label: 'Introducción a Python', sourceId: 'senior-tracks-1', description: 'Fundamentos de programación con Python.', stageNames: ['INTRODUCCIÓN A PYTHON'] },
  { id: 'python-estructuras', label: 'Estructuras de Datos en Python', sourceId: 'senior-tracks-1', description: 'Listas, diccionarios y organización de datos con Python.', stageNames: ['ESTRUCTURAS DE DATOS EN PYTHON'] },
  { id: 'digital-mindset-i', label: 'Digital Mindset', sourceId: 'digital-mindset', description: 'Mentalidad ágil, transformación digital y Scrum.', stageNames: ['Digital Mindset'] },
  { id: 'digital-mindset', label: 'Digital Mindset', sourceId: 'digital-mindset', description: 'Mentalidad digital, diseño centrado en usuarios, interfaz y marketing.' },
  { id: 'design-thinking', label: 'Design Thinking', sourceId: 'digital-mindset', description: 'Investigación, definición del problema e ideación.', stageNames: ['Design Thinking'] },
  { id: 'interfaz-usabilidad', label: 'Interfaz y Usabilidad', sourceId: 'digital-mindset', description: 'Experiencia de usuario, interfaces y pruebas.', stageNames: ['Interfaz y Usabilidad'] },
  { id: 'marketing-digital', label: 'Marketing Digital', sourceId: 'digital-mindset', description: 'Comunicación, campañas y estrategia digital.', stageNames: ['Marketing Digital'] },
  { id: 'senior-tracks-1', label: 'Senior Track 1 · Python', sourceId: 'senior-tracks-1', description: 'Datos, Python y gestión de proyectos.' },
  { id: 'senior-tracks-2', label: 'Senior Track 2 · Python', sourceId: 'senior-tracks-2', description: 'Marketing, diseño y modelado de datos.' },
  { id: 'senior-tracks-3', label: 'Senior Track 3 · Python', sourceId: 'senior-tracks-3', description: 'Interfaces, aprendizaje automático e inteligencia de negocios.' },
  { id: 'senior-track-data-1', label: 'Senior Track Data · Datos y hojas de cálculo', sourceId: 'senior-tracks-1', description: 'Análisis de datos, hojas de cálculo y datatón.', stageNames: ['INTRODUCCIÓN A DATA ANALYTICS', 'HOJAS DE CÁLCULO', 'DATATÓN'] },
  { id: 'senior-track-data-2', label: 'Senior Track Data · Modelado y Pandas', sourceId: 'senior-tracks-2', description: 'Modelos de datos, estadística y manipulación con Pandas.', stageNames: ['MODELOS DE DATOS Y ESTADÍSTICA', 'FUNDAMENTOS DE PYTHON PANDAS', 'MANIPULACIÓN AVANZADA'] },
  { id: 'senior-track-data-3', label: 'Senior Track Data · Inteligencia de negocios', sourceId: 'senior-tracks-3', description: 'Análisis e inteligencia de negocios.', stageNames: ['BUSINESS INTELLIGENCE'] },
  { id: 'senior-track-digital-mindset', label: 'Senior Track Digital Mindset', sourceId: 'digital-mindset', description: 'Mentalidad digital, diseño centrado en usuarios, interfaz y marketing.' },
  { id: 'senior-tracks-javascript-1', label: 'Senior Track 1 · JavaScript', sourceId: 'senior-tracks-javascript-1', description: 'Datos, JavaScript y gestión de proyectos.' },
  { id: 'senior-tracks-javascript-2', label: 'Senior Track 2 · JavaScript', sourceId: 'senior-tracks-javascript-2', description: 'Interfaces interactivas, marketing y datos.' },
  { id: 'senior-tracks-javascript-3', label: 'Senior Track 3 · JavaScript', sourceId: 'senior-tracks-javascript-3', description: 'Interfaces, APIs e inteligencia de negocios.' },
  { id: 'circuitos', label: 'Electrónica y circuitos', sourceId: 'circuitos', description: 'Construcción, medición y diagnóstico de circuitos.' },
  { id: 'monedhas', label: 'Educación financiera', sourceId: 'monedhas', description: 'Presupuesto, consumo, ahorro y decisiones fundamentadas.' },
  { id: 'ofimatica', label: 'Trabajo digital y oficina', sourceId: 'ofimatica', description: 'Documentos, datos, coordinación y calidad de entregas.' },
  { id: 'primer-trabajo', label: 'Perfil, CV y entrevistas', sourceId: 'primer-trabajo', description: 'Presentación profesional, búsqueda y postulación ficticia.' },
  { id: 'modelos', label: 'Diseño y modelado 3D', sourceId: 'modelos', description: 'Objetos 3D, medidas, pruebas y diseño funcional.' },
  { id: 'automatia', label: 'Automatización y agentes', sourceId: 'automatia', description: 'Flujos, agentes, pruebas y supervisión humana.' },
];

const seniorPython = ['senior-tracks-1', 'senior-tracks-2', 'senior-tracks-3'];
const seniorData = ['senior-track-data-1', 'senior-track-data-2', 'senior-track-data-3'];
const labor = ['circuitos', 'monedhas', 'ofimatica', 'primer-trabajo', 'modelos', 'automatia'];
export const trajectoryViews = [
  { id: 'bloques-ia', label: 'Bloques e Inteligencia Artificial', level: 'Level 2', courses: ['scratch-ia'] },
  { id: 'fundamentos-diseno', label: 'Fundamentos, Estructura y Diseño', level: 'Level 2', courses: ['web-1'] },
  { id: 'paginas-interactividad', label: 'Páginas Dinámicas e Interactividad', level: 'Level 3', courses: ['web-2'] },
  { id: 'herramientas-desarrollador', label: 'Herramientas del Desarrollador', level: 'Level 3', courses: ['git-basico'] },
  { id: 'python-intro', label: 'Introducción a Python', level: 'Level 4', courses: ['python-intro'] },
  { id: 'python-estructuras', label: 'Estructuras de Datos en Python', level: 'Level 4', courses: ['python-estructuras'] },
  { id: 'digital-mindset-2', label: 'Digital Mindset', level: 'Level 4', courses: ['digital-mindset-i'] },
  { id: 'design-thinking', label: 'Design Thinking', level: 'Level 5', courses: ['design-thinking'] },
  { id: 'interfaz-usabilidad', label: 'Interfaz y Usabilidad', level: 'Level 5', courses: ['interfaz-usabilidad'] },
  { id: 'marketing-digital', label: 'Marketing Digital', level: 'Level 5', courses: ['marketing-digital'] },
  { id: 'senior-track-python', label: 'Senior Track Python', level: '4.º y 5.º año', courses: seniorPython },
  { id: 'senior-track-data', label: 'Senior Track Data', level: '4.º y 5.º año', courses: seniorData },
  { id: 'senior-track-digital-mindset', label: 'Senior Track Digital Mindset', level: '4.º y 5.º año', courses: ['senior-track-digital-mindset'] },
  { id: 'preparacion-laboral', label: 'Serie Preparación Laboral', level: '4.º y 5.º año', courses: labor },
] as const;
export const projection = [
  { group: 'Primaria', grade: '7.º', level: 'Level 2', trajectories: ['bloques-ia', 'fundamentos-diseno'] },
  { group: 'Secundaria', grade: '1.º', level: 'Level 3', trajectories: ['paginas-interactividad', 'herramientas-desarrollador'] },
  { group: 'Secundaria', grade: '2.º', level: 'Level 4', trajectories: ['python-intro', 'python-estructuras', 'digital-mindset-2'] },
  { group: 'Secundaria', grade: '3.º', level: 'Level 5', trajectories: ['design-thinking', 'interfaz-usabilidad', 'marketing-digital'] },
  { group: 'Secundaria', grade: '4.º', level: '4.º', trajectories: ['preparacion-laboral', 'senior-track-python', 'senior-track-data', 'senior-track-digital-mindset'] },
  { group: 'Secundaria', grade: '5.º', level: '5.º', trajectories: ['preparacion-laboral', 'senior-track-python', 'senior-track-data', 'senior-track-digital-mindset'] },
] as const;

const levelWithYear = (level: string) => {
  const year = projection.find(row => row.level === level)?.grade;
  return year ? `${level} · ${year}${year === '7.º' ? '' : ' año'}` : level;
};

const viewById = (id: string) => courseViews.find((view) => view.id === id);
const courseLoaders = import.meta.glob('../data/cursos/*.json');
const unitsFor = (view: CourseView, source: SourceCourse) => source.units.filter((unit) => !view.stageNames || view.stageNames.includes(unit.sourceCourse || ''));
const groupFor = (unit: Unit, source: SourceCourse) =>
  unit.sourceCourse && unit.sourceCourse !== source.name
    ? unit.sourceCourse
    : unit.sourceModule || unit.sourceCourse || 'Clases';

function TrajectoryLink({ id, order }: { id: string; order?: number }) {
  const view = trajectoryViews.find(item => item.id === id)!;
  return <a className="projection-course-link" href={`#/trayecto/${id}`}>{order ? <span className="projection-sequence-number">{order}</span> : <BookOpen size={16}/>}<span>{view.label}</span><ArrowRight size={15}/></a>;
}

function ProjectionCard({ row }: { row: (typeof projection)[number] }) {
  const suggestedSequence = row.grade === '2.º' || row.grade === '3.º';
  return <article className="projection-card" id={`proyeccion-${row.group === 'Primaria' ? 'primaria' : 'secundaria'}-${row.grade[0]}`}><header className="projection-card-header"><strong>{row.grade}{row.group === 'Secundaria' ? ' año' : ''}</strong>{row.level.startsWith('Level') && <span>{row.level}</span>}</header>
      {(row.grade === '4.º' || row.grade === '5.º') && <p className="projection-clarification">Trayectos opcionales disponibles para este año.</p>}
      {suggestedSequence && <p className="projection-guidance">{row.grade === '2.º' ? 'Secuencia sugerida para los tres cursos.' : 'Secuencia sugerida: Design Thinking inicia el recorrido; Interfaz y Usabilidad y Marketing Digital son opcionales.'}</p>}
      <div className={`projection-links ${suggestedSequence ? 'projection-links-sequence' : ''}`}>{row.trajectories.map((id, index)=><TrajectoryLink key={id} id={id} order={suggestedSequence ? index + 1 : undefined}/>)}</div>
    </article>;
}

export function ProjectionSection() {
  return <section className="hub-tracks projection-section" id="proyeccion" aria-labelledby="projection-heading">
    <div className="hub-section-heading"><div><p className="eyebrow">ST. Catherine's Moorlands</p><h2 id="projection-heading">Proyección académica</h2></div><p>Los trayectos de cada año. Abrí uno para consultar sus cursos, módulos y clases.</p></div>
    <section className="projection-stage projection-stage-primary" aria-labelledby="projection-primary-heading"><div className="projection-stage-heading"><span>Primaria</span><h3 id="projection-primary-heading">Recorrido de primaria</h3></div><div className="projection-grid">{projection.filter(row => row.group === 'Primaria').map(row => <ProjectionCard key={row.grade} row={row}/>)}</div></section>
    <section className="projection-stage projection-stage-secondary" aria-labelledby="projection-secondary-heading"><div className="projection-stage-heading"><span>Secundaria</span><h3 id="projection-secondary-heading">Recorrido de secundaria</h3></div><div className="projection-grid">{projection.filter(row => row.group === 'Secundaria').map(row => <ProjectionCard key={row.grade} row={row}/>)}</div></section>
  </section>;
}

export function TrajectoryDetail({ id }: { id: string }) {
  const view = trajectoryViews.find(item => item.id === id);
  const [sources, setSources] = useState<Record<string, SourceCourse>>({});
  useEffect(() => {
    if (!view) return;
    let active = true;
    setSources({});
    Promise.all(view.courses.map(async courseId => {
      const course = viewById(courseId)!;
      const load = courseLoaders[`../data/cursos/${course.sourceId}.json`];
      const module = await load?.();
      return [courseId, (module as { default: SourceCourse }).default] as const;
    })).then(entries => { if (active) setSources(Object.fromEntries(entries)); });
    return () => { active = false; };
  }, [id]);
  if (!view) return null;
  return <main className="teacher-site course-teacher-site"><header className="teacher-header no-print"><a className="teacher-brand" href="#proyeccion"><div className="pai-brand"><img src="./digital-house-logo.svg" alt="Digital House"/><img className="pai-scms" src="./scms-logo.svg" alt="SCMS"/></div></a><div className="teacher-header-actions"><span>ST. Catherine's Moorlands</span><a className="pai-back" href="#proyeccion"><ArrowLeft size={16}/> Volver a la proyección</a></div></header>
    <div className="teacher-layout"><aside className="teacher-rail no-print"><p className="eyebrow">Detalle del trayecto</p><h1>{view.label}</h1><p>{levelWithYear(view.level)}</p><div className="teacher-roadmap-note"><BookOpen/><strong>Recorrido del trayecto</strong><p>Los cursos, módulos y clases se consultan en esta página.</p></div></aside>
      <article className="teacher-document"><section className="teacher-title-block"><div><span>Proyección académica · {levelWithYear(view.level)}</span><h1>{view.label}</h1><p>Cursos, módulos y clases del trayecto.</p></div><div className="teacher-duration"><BookOpen/><strong>{view.courses.length}</strong><span>{view.courses.length === 1 ? 'curso' : 'cursos'}</span></div></section>
        <section className="teacher-section"><div className="teacher-section-title"><Layers3/><div><span>{levelWithYear(view.level)}</span><h2>Detalle de cada clase</h2></div></div><div className="trajectory-course-list">{view.courses.map(courseId => <TrajectoryCourseContent key={courseId} id={courseId} source={sources[courseId]} showCourseTitle={view.courses.length > 1}/>)}</div></section>
      </article></div></main>;
}

function List({ items, title }: { items?: string[]; title: string }) {
  if (!items?.length) return null;
  return <div className="course-unit-list"><h5>{title}</h5><ul>{items.map((item, index) => <li key={index}>{item}</li>)}</ul></div>;
}

function TrajectoryCourseContent({ id, source, showCourseTitle }: { id: string; source?: SourceCourse; showCourseTitle: boolean }) {
  const view = viewById(id)!;
  if (!source) return <section className="trajectory-course-card">{showCourseTitle && <h3>{view.label}</h3>}<p>Cargando clases…</p></section>;
  const units = unitsFor(view, source);
  const groups = Array.from(new Set(units.map(unit => groupFor(unit, source))));
  const mandatory = units.filter(unit => unit.condition?.toLowerCase().startsWith('obligatoria')).length;
  const optional = units.filter(unit => unit.condition?.toLowerCase().startsWith('opcional')).length;
  const unspecified = units.length - mandatory - optional;
  const purpose = view.stageNames ? view.description : source.purpose;
  const outcome = view.stageNames ? units.at(-1)?.finalProduct || source.outcome : source.outcome;
  return <section className="trajectory-course-card"><header>{showCourseTitle && <h3>{view.label}</h3>}<p>{view.description}</p><small>{units.length} clases · {groups.length} módulos</small></header>
    <div className="teacher-purpose-grid"><div className="teacher-purpose-card why"><Target/><span>Propósito</span><p>{purpose}</p></div><div className="teacher-purpose-card result"><Check/><span>Resultado esperado</span><p>{outcome}</p></div></div>
    <p className="course-scope">{mandatory} clases obligatorias · {optional} opcionales{unspecified > 0 ? ` · ${unspecified} sin condición indicada` : ''}.</p>
    {groups.map(group => <div className="course-module" key={group}><h3>{group}</h3><div className="pai-levels">{units.filter(unit => groupFor(unit, source) === group).map(unit => <details key={unit.classNumber} className="course-content-group"><summary className="course-theory-unit-heading"><span className="course-class-number">{units.indexOf(unit) + 1}</span><h4>{unit.classTitle}</h4><span className="course-condition">{unit.condition || 'Clase'}</span><ChevronDown/></summary><div className="course-theory-unit-content"><List title="Objetivos" items={unit.learningGoals}/><List title="Contenidos" items={unit.sourceContents}/><List title="Habilidades" items={unit.skills}/>{unit.finalProduct && <p><strong>Producto o evidencia:</strong> {unit.finalProduct}</p>}{unit.studentActivity && <p><strong>Actividad:</strong> {unit.studentActivity}</p>}<List title="Evidencias de evaluación" items={unit.evidence}/><List title="Materiales" items={unit.materials}/><List title="Preparación docente" items={unit.teacherPrep}/><List title="Preguntas para acompañar" items={unit.guidingQuestions}/><List title="Distintos ritmos" items={unit.differentiation}/>{unit.theory?.length ? <div className="course-unit-list"><h5>Fundamentos y ejemplos</h5>{unit.theory.map((item,index)=><div className="course-theory-detail" key={index}><strong>{item.title}</strong><p>{item.explanation}</p>{item.example&&<small>{item.example}</small>}</div>)}</div> : null}{unit.commonDifficulties?.length ? <div className="course-unit-list"><h5>Dificultades frecuentes</h5>{unit.commonDifficulties.map((item,index)=><p key={index}><strong>{item.problem}</strong> {item.intervention}</p>)}</div> : null}{unit.vocabulary?.length ? <div className="course-unit-list"><h5>Vocabulario</h5>{unit.vocabulary.map((item,index)=><p key={index}><strong>{item.term}:</strong> {item.meaning}</p>)}</div> : null}{unit.extension&&<p><strong>Profundización:</strong> {unit.extension}</p>}{(unit.safetyNote||unit.careNote)&&<p><strong>Cuidados:</strong> {unit.safetyNote||unit.careNote}</p>}</div></details>)}</div></div>)}
  </section>;
}

export function CourseDetail({ id }: { id: string }) {
  const view = viewById(id);
  const [source, setSource] = useState<SourceCourse | null>(null);
  useEffect(() => {
    if (!view) return;
    setSource(null);
    const load = courseLoaders[`../data/cursos/${view.sourceId}.json`];
    load?.().then((module) => setSource((module as { default: SourceCourse }).default));
  }, [view?.sourceId]);
  if (!view) return null;
  if (!source) return <main className="teacher-site course-teacher-site"><p className="course-loading">Cargando el curso…</p></main>;
  const units = unitsFor(view, source);
  const groups = Array.from(new Set(units.map(unit => groupFor(unit, source))));
  const mandatory = units.filter(unit => unit.condition?.toLowerCase().startsWith('obligatoria')).length;
  const optional = units.filter(unit => unit.condition?.toLowerCase().startsWith('opcional')).length;
  const unspecified = units.length - mandatory - optional;
  const purpose = view.stageNames ? view.description : source.purpose;
  const outcome = view.stageNames ? units.at(-1)?.finalProduct || source.outcome : source.outcome;
  const trajectory = trajectoryViews.find(item => item.courses.some(courseId => courseId === id));
  const levelYear = trajectory ? levelWithYear(trajectory.level) : null;
  return <main className="teacher-site course-teacher-site"><header className="teacher-header no-print"><a className="teacher-brand" href="#proyeccion"><div className="pai-brand"><img src="./digital-house-logo.svg" alt="Digital House"/><img className="pai-scms" src="./scms-logo.svg" alt="SCMS"/></div></a><div className="teacher-header-actions"><span>ST. Catherine's Moorlands</span><a className="pai-back" href="#proyeccion"><ArrowLeft size={16}/> Volver a la proyección</a><button className="pai-print" onClick={() => window.print()}>Imprimir</button></div></header>
    <div className="teacher-layout"><aside className="teacher-rail no-print"><p className="eyebrow">Detalle del curso</p><h1>{view.label}</h1>{levelYear && <p className="course-context">{levelYear}</p>}<p>{view.description}</p><nav aria-label="Secciones del curso"><button type="button" onClick={() => document.getElementById("curso-resumen")?.scrollIntoView({behavior:"smooth"})} className="pai-rail-link"><span>1</span><div><strong>Descripción</strong><small>Propósito y resultado</small></div></button><button type="button" onClick={() => document.getElementById("curso-modulos")?.scrollIntoView({behavior:"smooth"})} className="pai-rail-link"><span>2</span><div><strong>Módulos y clases</strong><small>{units.length} clases</small></div></button></nav><div className="teacher-roadmap-note"><BookOpen/><strong>Recorrido del curso</strong><p>Objetivos, clases y recursos de {view.label} reunidos en un solo lugar.</p></div></aside>
      <article className="teacher-document"><section className="teacher-title-block"><div><span>Proyección académica · {levelYear || 'detalle del curso'}</span><h1>{view.label}</h1><p>{view.description}</p></div><div className="teacher-duration"><BookOpen/><strong>{units.length}</strong><span>clases</span></div></section>
        <section className="teacher-purpose-grid" id="curso-resumen"><div className="teacher-purpose-card why"><Target/><span>Propósito</span><p>{purpose}</p></div><div className="teacher-purpose-card result"><Check/><span>Resultado esperado</span><p>{outcome}</p></div></section>
        <section className="teacher-section"><div className="teacher-section-title"><ClipboardList/><div><span>Alcance del curso</span><h2>Recorrido de aprendizaje</h2></div></div><p className="course-scope">{mandatory} clases obligatorias · {optional} opcionales{unspecified > 0 ? ` · ${unspecified} sin condición indicada` : ''} · {groups.length} módulos.</p><div className="course-stage-chips">{groups.map(group=><button type="button" key={group} onClick={() => document.getElementById(`module-${groups.indexOf(group)}`)?.scrollIntoView({behavior:"smooth"})}>{group}</button>)}</div></section>
        <section className="teacher-section" id="curso-modulos"><div className="teacher-section-title"><Layers3/><div><span>Contenidos y actividades</span><h2>Detalle de cada clase</h2></div></div>{groups.map((group, groupIndex)=><div className="course-module" key={group} id={`module-${groupIndex}`}><h3>{group}</h3><div className="pai-levels">{units.filter(unit => groupFor(unit, source) === group).map(unit=><details key={unit.classNumber} className="course-content-group"><summary className="course-theory-unit-heading"><span className="course-class-number">{units.indexOf(unit)+1}</span><h4>{unit.classTitle}</h4><span className="course-condition">{unit.condition || 'Clase'}</span><ChevronDown/></summary><div className="course-theory-unit-content"><List title="Objetivos" items={unit.learningGoals}/><List title="Contenidos" items={unit.sourceContents}/><List title="Habilidades" items={unit.skills}/>{unit.finalProduct && <p><strong>Producto o evidencia:</strong> {unit.finalProduct}</p>}{unit.studentActivity && <p><strong>Actividad:</strong> {unit.studentActivity}</p>}<List title="Evidencias de evaluación" items={unit.evidence}/><List title="Materiales" items={unit.materials}/><List title="Preparación docente" items={unit.teacherPrep}/><List title="Preguntas para acompañar" items={unit.guidingQuestions}/><List title="Distintos ritmos" items={unit.differentiation}/>{unit.theory?.length ? <div className="course-unit-list"><h5>Fundamentos y ejemplos</h5>{unit.theory.map((item,index)=><div className="course-theory-detail" key={index}><strong>{item.title}</strong><p>{item.explanation}</p>{item.example&&<small>{item.example}</small>}</div>)}</div> : null}{unit.commonDifficulties?.length ? <div className="course-unit-list"><h5>Dificultades frecuentes</h5>{unit.commonDifficulties.map((item,index)=><p key={index}><strong>{item.problem}</strong> {item.intervention}</p>)}</div> : null}{unit.vocabulary?.length ? <div className="course-unit-list"><h5>Vocabulario</h5>{unit.vocabulary.map((item,index)=><p key={index}><strong>{item.term}:</strong> {item.meaning}</p>)}</div> : null}{unit.extension&&<p><strong>Profundización:</strong> {unit.extension}</p>}{(unit.safetyNote||unit.careNote)&&<p><strong>Cuidados:</strong> {unit.safetyNote||unit.careNote}</p>}</div></details>)}</div></div>)}</section>
        <section className="teacher-section no-print"><div className="teacher-section-title"><ArrowLeft/><div><span>Recorrido institucional</span><h2>Volver a la proyección</h2></div></div><a className="projection-back-link" href="#proyeccion">Ver todos los niveles y cursos <ArrowRight size={16}/></a></section>
      </article></div></main>;
}
