# Trayectoria de aprendizaje

Aplicación en español para consultar la proyección académica de primaria y secundaria, los cursos con el detalle de sus clases y los criterios de Diseño del PAI. La interfaz mantiene el estilo de Digital House e incorpora los logos de Digital House y SCMS.

La proyección está separada por nivel educativo. Cada trayecto abre sus cursos y cada curso muestra objetivos, contenidos, actividades, materiales y orientaciones para la enseñanza. El mapa conceptual presenta el recorrido de 7.º grado a 5.º año.

## Desarrollo

```bash
npm install
npm run dev
```

## Compilación

```bash
npm run build
```

## Despliegue en Vercel

La raíz del proyecto es la raíz de este repositorio. Vercel debe usar el preset **Vite**, ejecutar `npm run build` y publicar la carpeta `dist`. Estos valores están fijados en `vercel.json`.
