import {pageText,compact} from "../coincidencias.mjs";
import {readFile, writeFile} from 'node:fs/promises';
import {getDocument, GlobalWorkerOptions} from '../vendor/pdfjs/pdf.min.mjs';
GlobalWorkerOptions.workerSrc = new URL('../vendor/pdfjs/pdf.worker.min.mjs', import.meta.url).href;
for(let i=1;i<=7;i++) {
  const id=String(i).padStart(2,'0');
  const path=i===1?'antiguedad.pdf':'informes/'+id+'.pdf';
  const pdf=await getDocument({data:new Uint8Array(await readFile(path))}).promise;
  const pages=[];
  for(let n=1;n<=pdf.numPages;n++){
    const page=await pdf.getPage(n);
    const {items}=await page.getTextContent();
    pages.push(compact(pageText(items)));
    page.cleanup();
  }
  console.log(id,pages.length,pages.join(' ').split(' ').length);
  await writeFile('indices/'+id+'.json',JSON.stringify(pages));
  await pdf.destroy();
}
