import { projection } from './proyeccion';

const trajectoryNodes: Record<string, { lines: [string, string]; tone: string }> = {
  'bloques-ia': { lines: ['Bloques e', 'Inteligencia Artificial'], tone: 'cyan' },
  'fundamentos-diseno': { lines: ['Fundamentos,', 'Estructura y Diseño'], tone: 'emerald' },
  'paginas-interactividad': { lines: ['Páginas Dinámicas', 'e Interactividad'], tone: 'blue' },
  'herramientas-desarrollador': { lines: ['Herramientas del', 'Desarrollador'], tone: 'amber' },
  'senior-track-2': { lines: ['Senior Track', ''], tone: 'cyan' },
  'senior-track-3': { lines: ['Senior Track', ''], tone: 'blue' },
  'senior-track-python': { lines: ['Senior Track', 'Python'], tone: 'cyan' },
  'senior-track-data': { lines: ['Senior Track', 'Data'], tone: 'blue' },
  'preparacion-laboral': { lines: ['Serie Preparación', 'Laboral'], tone: 'amber' },
};

const columnX = [20, 216, 412, 608, 804, 1000];
const nodeWidth = 160;
const nodeHeight = 58;

export default function PAIMap() {
  return <div className="diploma-progression-map pai-concept-map">
    <span className="flow-chart-badge">Mapa conceptual · Trayectoria de aprendizaje</span>
    <figure className="flow-chart-canvas" aria-label="Recorrido horizontal de trayectos desde 7.º grado hasta 5.º año de secundaria">
      <svg className="flow-chart-svg" viewBox="0 0 1180 480" role="img" aria-labelledby="academic-map-title academic-map-description">
        <title id="academic-map-title">Trayectoria académica de 7.º grado a 5.º año</title>
        <desc id="academic-map-description">De izquierda a derecha aparecen 7.º grado y los cinco años de secundaria. Cada columna contiene los trayectos del año. Los de 4.º y 5.º son opciones sin flechas entre sí.</desc>
        <defs><marker id="flow-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" /></marker></defs>
        {projection.map((row, index) => {
          const x = columnX[index];
          const optional = index >= 4;
          const nodes = row.trajectories.map(id => ({ id, ...trajectoryNodes[id] }));
          const positions = nodes.length === 1 ? [194] : nodes.length === 2 ? [155, 273] : [116, 214, 312];
          return <g key={`${row.group}-${row.grade}`}>
            <text className="pai-map-year" x={x + 80} y="50" textAnchor="middle">{row.grade} {row.group === 'Primaria' ? 'grado' : 'año'}</text>
            <text className="pai-map-year-small" x={x + 80} y="71" textAnchor="middle">{row.group}</text>
            {index < projection.length - 1 && <path className="flow-line" d={`M${x + 168} 53 H${columnX[index + 1] - 13}`} />}
            {optional && <text className="pai-map-optional-label" x={x + 80} y="100" textAnchor="middle">Trayectos opcionales</text>}
            {!optional && nodes.length === 2 && <path className="flow-line" d={`M${x + 80} ${positions[0] + nodeHeight + 8} V${positions[1] - 12}`} />}
            {nodes.map((node, nodeIndex) => <a key={node.id} href={`#/trayecto/${node.id}`} className="flow-node-link" aria-label={`${row.grade} ${row.group}: ${node.lines.join(' ')}`}>
              <g className={`flow-node flow-tone-${node.tone}`} transform={`translate(${x} ${positions[nodeIndex]})`}>
                <rect width={nodeWidth} height={nodeHeight} rx="9" />
                <text className="pai-map-node-title" x="80" y={node.lines[1] ? 24 : 34} textAnchor="middle">{node.lines[0]}</text>
                {node.lines[1] && <text className="pai-map-node-title" x="80" y="42" textAnchor="middle">{node.lines[1]}</text>}
              </g>
            </a>)}
          </g>;
        })}
        <text className="pai-map-caption" x="590" y="456" textAnchor="middle">Cada trayecto abre sus cursos, módulos y clases</text>
      </svg>
    </figure>
    <ol className="pai-map-compact" aria-label="Recorrido de trayectos por año">
      {projection.map((row, index) => <li key={`${row.group}-${row.grade}`}>
        <header><strong>{row.grade} {row.group === 'Primaria' ? 'grado' : 'año'}</strong><span>{row.group}</span></header>
        {index >= 4 && <small>Trayectos opcionales</small>}
        <div>{row.trajectories.map(id => <a className={`pai-map-compact-node flow-tone-${trajectoryNodes[id].tone}`} key={id} href={`#/trayecto/${id}`}>{trajectoryNodes[id].lines.join(' ')}</a>)}</div>
      </li>)}
    </ol>
  </div>;
}
