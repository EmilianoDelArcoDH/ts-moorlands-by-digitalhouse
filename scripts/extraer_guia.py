from pathlib import Path
import json, re, sys
src=Path(sys.argv[1] if len(sys.argv)>1 else '/Users/macbookair/Downloads/Guia_diseno_PAI_Criterios.docx.md')
lines=src.read_text().splitlines()
name={'A':'Indagación y análisis','B':'Desarrollo de ideas','C':'Creación de la solución','D':'Evaluación'}
rows=[]
for year, start, end in [(1,26,257),(3,261,508),(5,815,915)]:
    chunk=lines[start-1:end-1]
    indices=[]
    for i,line in enumerate(chunk):
        m=re.match(r'^Criterio\s*([ABCD]):',line.replace('\xa0',' '))
        if m: indices.append((i,m.group(1)))
    for j,(i,key) in enumerate(indices):
        part=chunk[i+1:indices[j+1][0] if j+1<len(indices) else len(chunk)]
        cleaned=[]
        for line in part:
            line=line.replace('\\_','').replace('\\t',' ').replace('\xa0',' ')
            if re.match(r'^\s*(Criterios de evaluación de Diseño:|El currículo evaluado)',line): continue
            if re.match(r'^\s*(?:Guía de Diseño\s+\d+|\d+\s+Guía de Diseño|\d+)\s*$',line):
                if line.strip() != '0': continue
            line=re.sub(r'^Guía de Diseño\s+(?=El alumno)', '', line)
            if len(line)>2000 or line.startswith('![][image'): continue
            cleaned.append(line)
        text='\n'.join(cleaned).strip()
        note=''
        if year==5:
            note_match=re.search(r'\| Notas para el criterio A \|',text)
            if note_match: text=text[:note_match.start()].strip()
        marker=re.search(r'\*\*Nivel de logro|\| Nivel de logro \|',text)
        if not marker: marker=re.search(r'\n0\s*\n',text)
        objective=text[:marker.start()].strip() if marker else text
        descriptors=text[marker.start():].strip() if marker else ''
        rows.append({'year':year,'key':key,'title':name[key],'objectives':objective,'descriptors':descriptors,'note':note})
notes='\n'.join(lines[lines.index('| Notas para el criterio A |'):next(i for i,line in enumerate(lines) if line.startswith('[image1]:'))])
for row in rows:
    if row['year']!=5: continue
    m=re.search(r'\| Notas para el criterio '+row['key']+r' \|\n\| :---- \|\n(.*?)(?=\n\| Notas para el criterio [ABCD] \||\Z)',notes,re.S)
    if m: row['note']=m.group(1).strip().strip('|').strip()
out=Path('data/criterios.json')
out.write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
print('Extracted:',[(x['year'],x['key'],len(x['descriptors'])) for x in rows])
