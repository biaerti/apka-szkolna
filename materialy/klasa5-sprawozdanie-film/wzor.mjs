// Wzór sprawozdania z filmu (kl. 5, zadanie domowe): jedna strona A4 do otwarcia z linku.
// Film w przykładzie jest wymyślony (bez cudzych tytułów i treści).
// node materialy/klasa5-sprawozdanie-film/wzor.mjs  ->  public/materialy/klasa5-sprawozdanie-film-wzor.pdf
// Link dla uczniów: https://szkola.klippi.pl/materialy/klasa5-sprawozdanie-film-wzor.pdf
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { drukujPdf, ROOT } from '../pdf.mjs';

const zn = (t) => t.replace(/==(.+?)==/g, '<mark>$1</mark>');

const akapity = [
  {
    nazwa: 'Wstęp',
    pyt: 'kto? co? kiedy? gdzie?',
    tekst: 'W sobotę 6 grudnia razem z tatą i młodszą siostrą Zosią poszłam do kina w centrum handlowym. Obejrzeliśmy film przygodowy „Tajemnica starej latarni”.',
  },
  {
    nazwa: 'Rozwinięcie',
    pyt: 'co działo się po kolei?',
    tekst: '==Najpierw== kupiliśmy bilety i jeden duży popcorn na troje. ==Potem== zajęliśmy miejsca w siódmym rzędzie. Przed seansem wyświetlano reklamy i zapowiedzi innych filmów. ==Następnie== zgasły światła i zaczął się film. Opowiadał o rodzeństwie, które w czasie wakacji nad morzem znajduje w latarni stary dziennik i szuka zatopionego statku. Najbardziej podobała mi się scena burzy, bo dźwięk był tak głośny, że czułam się jak na łodzi. W tym momencie Zosia zasłoniła oczy. Film trwał prawie dwie godziny.',
  },
  {
    nazwa: 'Zakończenie',
    pyt: 'jak się skończyło? co o tym myślę?',
    tekst: '==Na koniec== zostaliśmy w sali do końca napisów, bo po nich pokazano jeszcze krótką scenę. W drodze do domu rozmawialiśmy o tym, czy statek naprawdę istniał. ==Uważam, że== to było udane popołudnie, a film polecam każdemu, kto lubi przygody i zagadki.',
  },
];

const html = `<!doctype html><html lang="pl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;800&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Nunito, sans-serif; color: #1d1d1f; font-size: 11.5pt; line-height: 1.45; }
  .strona { width: 210mm; height: 297mm; padding: 11mm 14mm 10mm; display: flex; flex-direction: column; gap: 4.2mm; overflow: hidden; }
  .naglowek { font-size: 9.5pt; color: #666; text-transform: uppercase; letter-spacing: .06em; font-weight: 800; }
  h1 { margin: 0; font-size: 21pt; line-height: 1.1; }
  h1 span { color: #b3261e; }
  .polecenie { background: #fff5d6; border-radius: 2.5mm; padding: 3mm 4mm; }
  .wzor { border: 0.8pt solid #d8d8d8; border-radius: 2.5mm; padding: 4mm 5mm 4.5mm; display: flex; flex-direction: column; gap: 3mm; }
  .tytul { text-align: center; font-weight: 800; font-size: 13pt; }
  .akapit { display: grid; grid-template-columns: 33mm 1fr; gap: 4mm; }
  .etykieta { border-right: 1.4pt solid #b3261e; padding-right: 3mm; font-size: 9.5pt; line-height: 1.3; }
  .etykieta b { display: block; color: #b3261e; font-size: 11pt; }
  .tekst { text-indent: 6mm; }
  mark { background: #ffe27a; padding: 0 .4mm; border-radius: .6mm; }
  .dol { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
  .ramka { background: #f3f5f8; border-radius: 2.5mm; padding: 3mm 4mm; font-size: 10.5pt; }
  .ramka h2 { margin: 0 0 1.5mm; font-size: 11.5pt; }
  .ramka ul { margin: 0; padding-left: 4.5mm; }
  .ramka li { margin: .6mm 0; }
  .dom { font-size: 10.5pt; border-left: 1.4pt solid #888; padding-left: 3mm; color: #333; }
</style></head><body>
  <div class="strona">
    <div class="naglowek">Język polski · klasa 5 · zadanie domowe</div>
    <h1>Sprawozdanie <span>z filmu</span> - wzór</h1>
    <div class="polecenie">Pójdź do kina albo obejrzyj film w domu. <b>Napisz sprawozdanie</b> z tego, jak oglądałeś(-aś) film:
      kiedy, gdzie i z kim, co działo się po kolei, o czym był film (krótko) i co o nim myślisz. Co najmniej 12 zdań.</div>

    <div class="wzor">
      <div class="tytul">Sprawozdanie z wyjścia do kina na film „Tajemnica starej latarni”</div>
      ${akapity.map((a) => `<div class="akapit">
        <div class="etykieta"><b>${a.nazwa}</b>${a.pyt}</div>
        <div class="tekst">${zn(a.tekst)}</div>
      </div>`).join('')}
    </div>

    <div class="dom"><b>Oglądasz w domu?</b> Zacznij tak samo: <i>W piątek wieczorem obejrzałem z mamą w domu film animowany
      „…”.</i> Potem opisz po kolei: jak się przygotowaliście, co działo się w filmie, co zrobiliście po nim.</div>

    <div class="dol">
      <div class="ramka">
        <h2>Pamiętaj</h2>
        <ul>
          <li>tytuł: <i>Sprawozdanie z…</i></li>
          <li>trzy akapity: wstęp, rozwinięcie, zakończenie</li>
          <li>czas przeszły: <i>poszedłem, obejrzałam</i></li>
          <li>wszystko po kolei, bez dialogów</li>
          <li>o treści filmu tylko 1-2 zdania, nie opowiadaj całego</li>
          <li>opinia krótko, na końcu</li>
        </ul>
      </div>
      <div class="ramka">
        <h2>Słowa, które pomagają</h2>
        <ul>
          <li><b>kolejność:</b> najpierw, potem, następnie, po chwili, w końcu, na koniec</li>
          <li><b>czas i miejsce:</b> w sobotę, po południu, w sali numer 3, w domu</li>
          <li><b>opinia:</b> uważam, że…, najbardziej podobało mi się…, polecam, bo…</li>
        </ul>
      </div>
    </div>
  </div>
</body></html>`;

mkdirSync(join(ROOT, 'tmp'), { recursive: true });
const htmlPath = join(ROOT, 'tmp', 'sprawozdanie-film-wzor.html');
writeFileSync(htmlPath, html);
const pdfPath = join(ROOT, 'public', 'materialy', 'klasa5-sprawozdanie-film-wzor.pdf');
await drukujPdf(htmlPath, pdfPath, 9375);
console.log(pdfPath);
