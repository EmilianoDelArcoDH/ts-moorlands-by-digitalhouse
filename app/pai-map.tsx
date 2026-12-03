import { projection } from './proyeccion';

const trajectoryNodes: Record<string, { lines: [string, string]; tone: string }> = {
  'bloques-ia': { lines: ['Bloques e', 'Inteligencia Artificial'], tone: 'cyan' },
  'fundamentos-diseno': { lines: ['Fundamentos,', 'Estructura y Diseño'], tone: 'emerald' },
  'paginas-interactividad': { lines: ['Páginas Dinámicas', 'e Interactividad'], tone: 'blue' },
  'herramientas-desarrollador': { lines: ['Herramientas del', 'Desarrollador'], tone: 'amber' },
  'python-intro': { lines: ['Introducción', 'a Python'], tone: 'cyan' },
  'python-estructuras': { lines: ['Estructuras de Datos', 'en Python'], tone: 'emerald' },
  'digital-mindset-2': { lines: ['Digital Mindset', ''], tone: 'blue' },
  'design-thinking': { lines: ['Design Thinking', ''], tone: 'cyan' },
  'interfaz-usabilidad': { lines: ['Interfaz', 'y Usabilidad'], tone: 'blue' },
  'marketing-digital': { lines: ['Marketing Digital', ''], tone: 'amber' },
  'senior-track-python': { lines: ['Senior Track', 'Python'], tone: 'cyan' },
  'senior-track-data': { lines: ['Senior Track', 'Data'], tone: 'blue' },
  'senior-track-digital-mindset': { lines: ['Senior Track', 'Digital Mindset'], tone: 'emerald' },
  'preparacion-laboral': { lines: ['Serie Preparación', 'Laboral'], tone: 'amber' },
};

const columnX = [20, 216, 412, 608, 804, 1000];
const nodeWidth = 160;
const nodeHeight = 58;

export default function PAIMap() {
  return <div className="diploma-progression-map pai-concept-map">
    <span className="flow-chart-badge">Mapa conceptual · Trayectoria de aprendizaje</span>
    <figure className="flow-chart-canvas" aria-label="Recorrido horizontal de trayectos desde 7.º hasta 5.º año de secundaria">
      <svg className="flow-chart-svg" viewBox="0 0 1180 480" role="img" aria-labelledby="academic-map-title academic-map-description">
        <title id="academic-map-title">Trayectoria académica de 7.º a 5.º año</title>
        <desc id="academic-map-description">De izquierda a derecha aparecen 7.º y los cinco años de secundaria, con su nivel del Digital Skills Diploma. En 2.º y 3.º las flechas indican una secuencia sugerida. Los trayectos de 4.º y 5.º son opciones sin flechas entre sí.</desc>
        <defs><marker id="flow-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" /></marker></defs>
        {projection.map((row, index) => {
          const x = columnX[index];
          const optional = index >= 4;
          const nodes = row.trajectories.map(id => ({ id, ...trajectoryNodes[id] }));
          const positions = nodes.length === 1 ? [194] : nodes.length === 2 ? [155, 273] : nodes.length === 3 ? [130, 230, 330] : [130, 210, 290, 370];
          return <g key={`${row.group}-${row.grade}`}>
            <text className="pai-map-year" x={x + 80} y="50" textAnchor="middle">{row.grade}{row.group === 'Secundaria' ? ' año' : ''}</text>
            <text className="pai-map-year-small" x={x + 80} y="71" textAnchor="middle">{index < 4 ? row.level : row.group}</text>
            {index < projection.length - 1 && <path className="flow-line" d={`M${x + 168} 53 H${columnX[index + 1] - 13}`} />}
            {optional && <text className="pai-map-optional-label" x={x + 80} y="100" textAnchor="middle">Trayectos opcionales</text>}
            {(index === 2 || index === 3) && <text className="pai-map-optional-label" x={x + 80} y="100" textAnchor="middle">Secuencia sugerida</text>}
            {!optional && nodes.length === 2 && <path className="flow-line" d={`M${x + 80} ${positions[0] + nodeHeight + 8} V${positions[1] - 12}`} />}
            {(index === 2 || index === 3) && nodes.slice(0, -1).map((_, nodeIndex) => <path key={nodeIndex} className="flow-line" d={`M${x + 80} ${positions[nodeIndex] + nodeHeight + 8} V${positions[nodeIndex + 1] - 12}`} />)}
            {nodes.map((node, nodeIndex) => <a key={node.id} href={`#/trayecto/${node.id}`} className="flow-node-link" aria-label={`${row.grade}, ${row.level}: ${node.lines.join(' ')}`}>
              <g className={`flow-node flow-tone-${node.tone}`} transform={`translate(${x} ${positions[nodeIndex]})`}>
                <rect width={nodeWidth} height={nodeHeight} rx="9" />
                <text className="pai-map-node-title" x="80" y={node.lines[1] ? 24 : 34} textAnchor="middle">{node.lines[0]}</text>
                {node.lines[1] && <text className="pai-map-node-title" x="80" y="42" textAnchor="middle">{node.lines[1]}</text>}
              </g>
            </a>)}
            {index === 3 && <text className="pai-map-optional-label" x={x + 80} y="414" textAnchor="middle">2 y 3: opcionales</text>}
          </g>;
        })}
        <text className="pai-map-caption" x="590" y="456" textAnchor="middle">Cada trayecto abre sus cursos, módulos y clases</text>
      </svg>
    </figure>
    <ol className="pai-map-compact" aria-label="Recorrido de trayectos por año">
      {projection.map((row, index) => <li key={`${row.group}-${row.grade}`}>
        <header><strong>{row.grade}{row.group === 'Secundaria' ? ' año' : ''}</strong><span>{index < 4 ? row.level : row.group}</span></header>
        {index >= 4 && <small>Trayectos opcionales</small>}
        {(index === 2 || index === 3) && <small>Secuencia sugerida{index === 3 ? ' · los dos últimos son opcionales' : ''}</small>}
        <div>{row.trajectories.map((id, courseIndex) => <a className={`pai-map-compact-node flow-tone-${trajectoryNodes[id].tone}`} key={id} href={`#/trayecto/${id}`}>{index === 2 || index === 3 ? `${courseIndex + 1}. ` : ''}{trajectoryNodes[id].lines.join(' ')}</a>)}</div>
      </li>)}
    </ol>
  </div>;
}
