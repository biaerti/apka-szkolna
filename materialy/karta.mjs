// Karta pracy na 2 strony A4: karta.mjs w folderze działu -> dwa PDF-y.
// Uzycie: node materialy/karta.mjs klasa4-rozdzial1
// Wynik w output/materialy/: <plik>.pdf (puste luki, do druku dla uczniów)
// i <plik>-rozwiazania.pdf (ta sama karta z wpisanymi odpowiedziami, do wyświetlenia).
// Oba idą do prywatnego bucketu: python materialy/wyslij.py <folder>.
// Sprawdzian w tej samej szacie: node materialy/karta.mjs klasa4-rozdzial1 sprawdzian-karta.mjs
// (KARTA.wersje = grupy A, B..., tematy bez ramki wiedzy, punkty przy zadaniach;
// plik z treścią jest w .gitignore, bo repo jest publiczne).
// Karta (nie sprawdzian) dostaje też wersję na projektor: public/materialy/karty/<plik>.html -
// luki do wpisywania, klikane zakreślanie i podkreślanie, przycisk „Odpowiedź” przy każdym zadaniu.
// Sprawdzian dostaje taką samą wersję do omówienia na projektorze, ale tylko w output/materialy/
// (<plik>-projektor.html -> prywatny bucket przez wyslij.py), z przełącznikiem grup.
// Ćwiczenia do domu (KARTA.domowa, np. domowe.mjs): ta sama wersja HTML jest linkiem dla uczniów
// do VULCANA - „Sprawdź” zamiast „Odpowiedź”, układ na telefon, a PDF do druku też w public/materialy/.
import { writeFileSync, mkdirSync, copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { drukujPdf, znaczniki as z, STYL_BAZOWY, ROOT } from './pdf.mjs';

const folder = process.argv[2] || 'klasa4-rozdzial1';
const plikDanych = process.argv[3] || 'karta.mjs';
// --dostosowany: sprawdzian dla uczniów z orzeczeniem z KARTA_DOSTOSOWANY (KARTA.duza = większa czcionka).
const dane = await import(pathToFileURL(join(ROOT, 'materialy', folder, plikDanych)).href);
const KARTA = process.argv.includes('--dostosowany') ? dane.KARTA_DOSTOSOWANY : dane.KARTA;

/** Na projektorze (wersja HTML do klikania) zamiast druku. */
let ekran = false;
const attr = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Kolor tematu zmieszany z białym (zamiast color-mix, którego nie ma Chrome 109 w szkole). */
function jasny(hex, proc) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(c * proc / 100 + 255 * (1 - proc / 100)).toString(16).padStart(2, '0');
  return `#${mix(n >> 16)}${mix((n >> 8) & 255)}${mix(n & 255)}`;
}

/** Na projektorze linijka z ((podkreśleniami)): klikalne wszystkie wyrazy (albo litery, gdy
 * podkreśla się kawałek wyrazu), żeby nie zdradzić, które są dobre. */
function klikalne(tekst) {
  const kawalki = [];
  let ostatni = 0;
  for (const m of tekst.matchAll(/\(\((.+?)\)\)/g)) {
    kawalki.push({ t: tekst.slice(ostatni, m.index), ok: false }, { t: m[1].replace(/^[~^]/, ''), ok: true });
    ostatni = m.index + m[0].length;
  }
  kawalki.push({ t: tekst.slice(ostatni), ok: false });
  const litery = /\p{L}\(\(|\)\)\p{L}/u.test(tekst);
  const sl = (t, ok) => `<span class="sl"${ok ? ' data-ok="1"' : ''}>${z(t)}</span>`;
  return kawalki.map(({ t, ok }) => {
    if (litery) return [...t].map((c) => (/\p{L}/u.test(c) ? sl(c, ok) : z(c))).join('');
    if (ok) return sl(t, true);
    return t.split(/([^\p{L}\p{N}-]+)/u).map((w, i) => (i % 2 || !w ? z(w) : sl(w, false))).join('');
  }).join('');
}

const KOLORY = ['#8A4FD0', '#1FA58A', '#E0679A', '#D98A1F', '#2A8C9E', '#B5562B', '#D6336C', '#2F7D5B', '#1B6E8F', '#C2410C'];

/** Luki [[...]], wybór {{a|*b}}, podkreślenia ((...)), kółka <<...>> + zwykłe znaczniki. */
function linia(tekst, rozw, wLinii = false) {
  // Na ekranie słowa są klikane, a luki [[...]] w tej samej linii zostają polami do wpisania.
  if (ekran && !rozw && tekst.includes('((') && !tekst.includes('((!')) {
    return tekst.split(/(\[\[.+?\]\])/).map((k, i) => (i % 2 ? linia(k, rozw, wLinii) : k ? klikalne(k) : '')).join('');
  }
  const czesci = [];
  const re = /\[\[(.+?)(?:\|(\d+))?\]\]|\{\{(.+?)\}\}|\(\((.+?)\)\)|<<(.+?)>>/g;
  let ostatni = 0;
  for (const m of tekst.matchAll(re)) {
    czesci.push(z(tekst.slice(ostatni, m.index)));
    if (m[1] !== undefined) {
      const szer = m[2] ? `${m[2]}mm` : '20mm';
      const dluga = !wLinii && m[2] && Number(m[2]) >= 60;
      // Krótka luka na literę (np. ó/u) - zawsze z widoczną kreską, także w tabeli.
      const litera = m[2] && Number(m[2]) <= 8 ? ' litera' : '';
      czesci.push(ekran && !rozw
        ? `<span class="luka${dluga ? ' dluga' : ''}${litera}" style="min-width:${szer}" contenteditable="true" spellcheck="false" data-odp="${attr(m[1])}"></span>`
        : `<span class="luka${dluga ? ' dluga' : ''}${litera}" style="min-width:${szer}">${rozw ? `<span class="pis">${z(m[1])}</span>` : ''}</span>`);
    } else if (m[3] !== undefined) {
      czesci.push(`<span class="wybor">${m[3].split('|').map((o) => {
        const dobra = o.startsWith('*');
        return `<span class="opc${rozw && dobra ? ' zakr' : ''}"${ekran && dobra ? ' data-ok="1"' : ''}>${z(dobra ? o.slice(1) : o)}</span>`;
      }).join('')}</span>`);
    } else if (m[4] !== undefined) {
      // ((~x)) falista, ((^x)) zygzak, ((x)) prosta; ((!...)) widoczne zawsze (legenda w poleceniu).
      const [, zawsze, rodzaj, slowo] = m[4].match(/^(!?)([~^]?)(.*)$/s);
      const styl = rodzaj === '~' ? ' fal' : rodzaj === '^' ? ' zyg' : '';
      czesci.push(`<span class="${rozw || zawsze ? `podkr${styl}` : ''}">${z(slowo)}</span>`);
    } else {
      czesci.push(`<span class="${rozw ? 'kolko' : ''}">${z(m[5])}</span>`);
    }
    ostatni = m.index + m[0].length;
  }
  czesci.push(z(tekst.slice(ostatni)));
  return czesci.join('');
}

function tabela(t, rozw) {
  const glowa = t.naglowki ? `<thead><tr>${t.naglowki.map((h) => `<th>${z(h)}</th>`).join('')}</tr></thead>` : '';
  return `<table class="tab">${glowa}
  <tbody>${t.wiersze.map((w) => `<tr>${w.map((c) => `<td>${linia(c, rozw)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function strona(rozw) {
  if (KARTA.wersje) return dokument(KARTA.wersje.map((w) => arkusz(w.tematy, rozw, w.grupa, w.duza)).join(''));
  return dokument(arkusz(KARTA.tematy, rozw));
}

function arkusz(tematyDanych, rozw, grupa, duza = KARTA.duza) {
  const suma = tematyDanych.reduce((s, t) => s + t.zadania.reduce((s2, zad) => s2 + (zad.punkty ?? 0), 0), 0);
  const tematy = tematyDanych.map((t, i) => {
    let nr = 0;
    const zadania = t.zadania.map((zad) => {
      nr += 1;
      // wLinii: długa luka zostaje w tej samej linii co zdanie (oszczędza miejsce na sprawdzianie).
      const linie = (zad.linie ?? []).map((l) => `<div class="l">${linia(l, rozw, zad.wLinii)}</div>`).join('');
      // Wiersz: każdy wers w osobnej linijce, pusty napis = przerwa między zwrotkami.
      const wiersz = zad.wiersz
        ? `<div class="wiersz">${zad.wiersz.map((w) => (w ? `<div>${linia(w, rozw)}</div>` : '<div class="przerwa"></div>')).join('')}</div>`
        : '';
      // Pytania: [pytanie, odpowiedź] równo w dwóch kolumnach.
      const pytania = zad.pytania
        ? `<div class="pyt">${zad.pytania.map(([p, o]) => `<div class="p">${z(p)}</div><div class="o">${linia(o, rozw, true)}</div>`).join('')}</div>`
        : '';
      // Pisanie: puste linie, a w rozwiązaniach przykładowa odpowiedź i kryteria.
      const wzorHtml = () => `<div class="wzor">${linia(zad.wzor ?? '', true).replace(/\n/g, '<br>')}</div>`;
      const pisanie = zad.pisanie && ekran
        ? `<div class="pisz" contenteditable="true" spellcheck="false" style="height:${zad.pisanie * 8}mm"></div><template>${wzorHtml()}</template>`
        : zad.pisanie
        ? (rozw
          ? `<div class="wzor">${linia(zad.wzor ?? '', rozw).replace(/\n/g, '<br>')}</div>`
          : '<div class="lin"></div>'.repeat(zad.pisanie))
        : '';
      const pisanieZIlustracja = zad.ilustracja
        ? `<div class="pisanie-ilustracja${zad.ilustracjaMala ? ' mala' : ''}"><div>${pisanie}</div><img src="data:image/png;base64,${readFileSync(join(ROOT, zad.ilustracja.replace(/^\//, ''))).toString('base64')}" alt="${attr(zad.alt ?? 'Przedmiot do opisania')}"></div>`
        : pisanie;
      // Na sprawdzianie dla ucznia kratka na zdobyte punkty: [  ] / 3 pkt.
      const pkt = !zad.punkty ? ''
        : grupa && !rozw && !ekran ? `<span class="pkt ocena"><span class="kratka"></span>/ ${zad.punkty} pkt</span>`
        : `<span class="pkt">${zad.punkty} pkt</span>`;
      return `<div class="zad">
        <div class="pol">${ekran ? `<button type="button" class="pokaz">${KARTA.domowa ? 'Sprawdź' : 'Odpowiedź'}</button>` : ''}${ekran && (zad.info || zad.przyklad) ? '<button type="button" class="info-btn">Info</button>' : ''}${pkt}<span class="nr">${i + 1}.${nr}</span> ${z(zad.polecenie)}</div>
        ${ekran && zad.info ? `<div class="info" hidden>${z(zad.info)}</div>` : ''}
        ${ekran && zad.przyklad ? `<template class="przyklad">${zad.przyklad.map((k) => `<div class="krok">${linia(k, true)}</div>`).join('')}</template>` : ''}
        ${wiersz}${pytania}
        ${linie ? `<div class="linie${zad.kolumny ? ` k${zad.kolumny}` : ''}">${linie}</div>` : ''}
        ${zad.tabela ? tabela(zad.tabela, rozw) : ''}
        ${pisanieZIlustracja}
        ${rozw && zad.kryteria ? `<div class="kryt">${z(zad.kryteria)}</div>` : ''}
      </div>`;
    }).join('');
    const k = KOLORY[i % KOLORY.length];
    const kolor = `--k:${k};--k9:${jasny(k, 9)};--k12:${jasny(k, 12)};--k45:${jasny(k, 45)}`;
    if (!t.wiedza) {
      return `<section class="temat bez-wiedzy" style="${kolor}">
      <h2><span>${i + 1}</span>${z(t.tytul)}</h2>
      <div class="zadania">${zadania}</div>
    </section>`;
    }
    return `<section class="temat" style="${kolor}">
      <div class="wiedza"><h2><span>${i + 1}</span>${z(t.tytul)}</h2>${t.wiedza.map((w) => `<p${/^\*\*(M|D|C|B|N|Ms|W)\*\* - /.test(w) ? ' class="przyp"' : ''}>${z(w)}</p>`).join('')}${t.ilustracja ? `<img class="przedmiot" src="data:image/png;base64,${readFileSync(join(ROOT, 'public', t.ilustracja.replace(/^\//, ''))).toString('base64')}" alt="${attr(t.alt ?? 'Przedmiot do opisania')}">` : ''}</div>
      <div class="zadania">${zadania}</div>
    </section>`;
  }).reduce((html, sekcja, i) => {
    // obok: temat stoi w prawej kolumnie obok poprzedniego (dwa wąskie tematy w jednym rzędzie).
    if (!tematyDanych[i].obok) return [...html, sekcja];
    return [...html.slice(0, -1), `<div class="para">${html.at(-1)}${sekcja}</div>`];
  }, []).join('');

  // Sprawdzian (grupa): imię, klasa i data w osobnym wierszu, bo w nagłówku jest jeszcze litera grupy.
  const prawa = rozw
    ? '<div class="rozw">Rozwiązania</div>'
    : grupa || ekran ? '' : `<div class="imie">Imię i nazwisko: ..........................................</div>`;
  return `<section class="arkusz${grupa ? ' sprawdzian' : ''}${duza ? ' duza' : ''}${rozw ? ' rozwiazania' : ''}"${grupa && ekran ? ` data-grupa="${grupa}"` : ''}>
<div class="gora"><h1>${z(KARTA.tytul)}</h1><div class="pod">${z(KARTA.klasa)} · ${z(KARTA.podtytul)}</div>
${prawa}${grupa ? `<div class="grupa">Grupa ${grupa}</div>` : ''}</div>
${ekran && KARTA.wstep ? `<p class="wstep">${z(KARTA.wstep)}</p>` : ''}
${grupa && !rozw && !ekran ? `<div class="dane"><span>Imię i nazwisko:</span><span>Data:</span><span class="wynik">Wynik: ……… / ${suma} pkt</span></div>` : ''}
${tematy}
</section>`;
}

function dokument(tresc) {
  return `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${z(KARTA.tytul)}</title><style>
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap&subset=latin-ext');
${STYL_BAZOWY}
@page { size: A4; margin: 9mm 10mm 9mm; }
body { font-size: 10pt; line-height: 1.3; }
.gora { display: flex; align-items: flex-end; gap: 5mm; border-bottom: 2.5px solid var(--ciemny); padding-bottom: 1.5mm; }
.gora h1 { font-size: 19pt; }
.gora .pod { font-family: 'Baloo 2'; font-size: 12pt; color: var(--szary); }
.gora h1, .gora .pod { white-space: nowrap; }
.gora .imie { margin-left: auto; font-size: 10pt; color: var(--szary); white-space: nowrap; overflow: hidden; min-width: 0; }
.gora .rozw { margin-left: auto; font-family: 'Caveat'; font-size: 20pt; color: var(--czerw); }
.temat { display: grid; grid-template-columns: 58mm 1fr; gap: 4mm; padding: 2.6mm 0; border-bottom: 1px dashed var(--ramka); break-inside: avoid; }
.wiedza { background: var(--k9); border-left: 3px solid var(--k); border-radius: 0 3mm 3mm 0; padding: 2mm 3mm; font-size: 9.2pt; line-height: 1.3; }
.wiedza h2 { font-size: 12.5pt; color: var(--k); margin-bottom: 1mm; display: flex; align-items: center; gap: 1.8mm; }
.wiedza h2 span { background: var(--k); color: #fff; border-radius: 99px; min-width: 5.5mm; height: 5.5mm; font-size: 10pt; display: inline-flex; align-items: center; justify-content: center; }
.wiedza p + p { margin-top: 1mm; }
.wiedza .przedmiot { display: block; width: 100%; max-height: 28mm; object-fit: contain; margin-top: 2mm; background: #fff; }
.zad + .zad { margin-top: 1.8mm; }
.pol { font-weight: 800; }
.pol .nr { display: inline-block; background: var(--k); color: #fff; border-radius: 99px; padding: 0 1.8mm; font-size: 8.5pt; margin-right: .5mm; }
.linie { margin: .6mm 0 0 2mm; line-height: 2; }
.wiersz { margin: 1.2mm 0 1mm 8mm; padding: .5mm 0 .5mm 4mm; border-left: 2px solid var(--k45); font-size: 10.5pt; line-height: 1.55; font-style: italic; }
.wiersz .przerwa { height: 2mm; }
.pyt { display: grid; grid-template-columns: max-content 1fr; column-gap: 3mm; row-gap: 1mm; align-items: end; margin: .6mm 0 0 2mm; line-height: 1.9; }
.pyt .p { font-weight: 700; }
.pyt .o .luka { display: block; min-width: 0 !important; max-width: 95mm; margin: 0; }
.linie.k2 { display: grid; grid-template-columns: 1fr 1fr; column-gap: 4mm; }
.linie.k3 { display: grid; grid-template-columns: 1fr 1fr 1fr; column-gap: 3mm; }
.linie.k4 { display: grid; grid-template-columns: repeat(4, 1fr); column-gap: 3mm; }
.luka { display: inline-block; border-bottom: 1.3px dotted #8d7b6b; height: 5.2mm; vertical-align: -1.2mm; text-align: center; margin: 0 .8mm; position: relative; }
.luka.dluga { min-width: 0 !important; display: block; margin: .3mm 0 0 0; }
.l:has(.luka.dluga) { margin-bottom: .6mm; }
.pis { font-family: 'Caveat'; font-weight: 700; font-size: 14.5pt; color: var(--czerw); line-height: 1; white-space: nowrap; padding: 0 1mm; }
.luka.dluga .pis { white-space: normal; }
.wybor { display: inline-flex; flex-wrap: wrap; gap: 1.2mm 1.5mm; margin-left: .5mm; }
.opc { white-space: nowrap; padding: 0 1.6mm; border: 1.5px solid transparent; border-radius: 99px; background: #f6efe4; line-height: 1.5; }
.opc.zakr { border-color: var(--czerw); background: #fff; }
.podkr { text-decoration: underline 2px var(--czerw); text-underline-offset: 2px; }
.podkr.fal, .podkr.zyg { text-decoration: none; padding-bottom: 5px; background-repeat: repeat-x; background-position: left bottom; }
.podkr.fal { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='6'%3E%3Cpath d='M0 3 Q3 0 6 3 T12 3' fill='none' stroke='%23D62828' stroke-width='1.5'/%3E%3C/svg%3E"); }
.podkr.zyg { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='7'%3E%3Cpolyline points='0,6 4,1 8,6' fill='none' stroke='%23D62828' stroke-width='1.5' stroke-linejoin='miter'/%3E%3C/svg%3E"); }
.tab { margin: 1mm 0 0 2mm; border-collapse: collapse; }
.tab th { background: var(--k); color: #fff; font-family: 'Baloo 2'; font-size: 9.5pt; padding: .4mm 2.5mm; text-align: left; }
.tab td { border: 1px solid var(--ramka); padding: .3mm 1.5mm; height: 7mm; }
.tab:not(:has(thead)) td { min-width: 28mm; }
.tab:not(:has(thead)) tr:first-child td { background: var(--k12); }
.tab td .luka { border-bottom: none; }
.tab td .luka.litera, .luka.litera { border-bottom: 1.5px solid #6b5a4b; margin: 0 .4mm; }
.wiedza p.przyp { margin-top: .2mm; }
.tab .wybor { flex-wrap: nowrap; }
.tab .opc { font-size: 9pt; padding: 0 1.3mm; }
.tab td:first-child { white-space: nowrap; }
.stopka { margin-top: 2mm; text-align: center; font-size: 8.5pt; color: var(--szary); }
.arkusz + .arkusz { break-before: page; }
.gora .grupa { margin-left: auto; font-family: 'Baloo 2'; font-weight: 800; font-size: 15pt; color: #fff; background: var(--roz); border-radius: 2mm; padding: 0 3mm; line-height: 1.35; align-self: center; white-space: nowrap; }
.gora .rozw + .grupa { margin-left: 0; }
.dane { display: grid; grid-template-columns: 3fr 1.2fr 1.3fr; gap: 6mm; margin-top: 2mm; font-size: 9.5pt; color: var(--szary); }
.dane span { border-bottom: 1px dotted var(--szary); padding-bottom: .5mm; }
.temat.bez-wiedzy { display: block; break-inside: auto; padding: 1.8mm 0; }
.para { display: grid; grid-template-columns: 1fr 1fr; column-gap: 6mm; border-bottom: 1px dashed var(--ramka); break-inside: avoid; }
.para > .temat { border-bottom: 0; min-width: 0; }
.sprawdzian .linie { line-height: 1.8; }
.temat.bez-wiedzy .zad { break-inside: avoid; }
.temat.bez-wiedzy > h2 { break-after: avoid; font-size: 12.5pt; color: var(--k); display: flex; align-items: center; gap: 1.8mm; margin-bottom: .6mm; }
.temat.bez-wiedzy > h2 span { background: var(--k); color: #fff; border-radius: 99px; min-width: 5.5mm; height: 5.5mm; font-size: 10pt; display: inline-flex; align-items: center; justify-content: center; }
.pol .pkt.ocena { display: inline-flex; align-items: center; gap: 1mm; font-size: 9.5pt; color: var(--ciemny); border: 0; padding: 0; line-height: 1.2; }
.pol .pkt .kratka { display: inline-block; width: 8mm; height: 4.4mm; border: 1.3px solid var(--ciemny); border-radius: 1mm; background: #fff; }
.pol .pkt { float: right; font-weight: 700; font-size: 8.5pt; color: var(--szary); border: 1px solid var(--ramka); border-radius: 2mm; padding: 0 1.5mm; margin-left: 2mm; }
.lin { border-bottom: 1px solid #b9a894; height: 8mm; margin-left: 2mm; }
.pisanie-ilustracja { display: grid; grid-template-columns: minmax(0, 1fr) 50mm; gap: 4mm; align-items: start; }
.pisanie-ilustracja img { display: block; width: 100%; height: 58mm; object-fit: contain; }
.rozwiazania .pisanie-ilustracja img { height: 45mm; }
.pisanie-ilustracja.mala { grid-template-columns: minmax(0, 1fr) 40mm; }
.pisanie-ilustracja.mala img { height: 35mm; }
.sprawdzian .tab td { height: 6.5mm; }
.wzor { margin: 1mm 0 0 2mm; font-family: 'Caveat'; font-weight: 700; font-size: 15pt; color: var(--czerw); line-height: 1.35; }
.kryt { margin: 1mm 0 0 2mm; font-size: 9pt; color: var(--szary); }
.kolko { border: 1.8px solid var(--czerw); border-radius: 50%; padding: 0 1.2mm; }
.dane .wynik { border-bottom: 0; text-align: right; font-family: 'Baloo 2'; font-size: 12pt; font-weight: 800; color: var(--ciemny); }
:root { --czerw: #D62828; }
${STYL_DUZA}
${ekran ? STYL_EKRAN : ''}
${KARTA.gesta ? `@media print {
.sprawdzian:not(.duza) .temat.bez-wiedzy { padding: 1mm 0; break-inside: avoid; }
.sprawdzian:not(.duza) .linie { line-height: 1.65; }
.sprawdzian:not(.duza) .lin { height: 7mm; }
}` : ''}
</style></head><body${ekran ? ' class="ekran"' : ''}>
${ekran ? `<div class="pasek">${(KARTA.wersje ?? []).map((w) => `<button type="button" class="grupa-btn" data-grupa="${w.grupa}">Grupa ${w.grupa}</button>`).join('')}<span class="odstep"></span>${KARTA.domowa
    ? `<a class="druk" href="../${KARTA.plik}.pdf" target="_blank" rel="noreferrer">Wersja do druku (PDF)</a>`
    : '<button type="button" id="wszystko">Pokaż wszystkie odpowiedzi</button>'}<button type="button" id="wyczysc">${KARTA.wersje ? 'Wyczyść' : 'Wyczyść kartę'}</button></div>
<main id="karta">${tresc}</main>
<div id="okno" hidden><div class="okno-tlo"></div><div class="okno-karta">
<button type="button" class="okno-x" aria-label="Zamknij">×</button>
<div class="okno-tytul">Jak to zrobić?</div><div class="okno-pol"></div><div class="okno-info"></div><div class="okno-kroki"></div>
<div class="okno-dol"><button type="button" class="okno-znowu">Jeszcze raz</button><button type="button" class="okno-zamknij">Rozumiem</button></div>
</div></div>
<script>${SKRYPT_EKRAN.replace('__KLUCZ__', `karta:${KARTA.plik}:${tresc.length}`)}</script>` : tresc}
</body></html>`;
}

// Sprawdzian dostosowany (KARTA.duza albo grupa z duza: true): większe litery i więcej miejsca na wpisywanie.
const STYL_DUZA = `
.duza { font-size: 12pt; line-height: 1.35; }
.duza.sprawdzian .linie { line-height: 1.95; }
.duza .temat.bez-wiedzy { padding: 2.4mm 0; break-inside: avoid; }
.duza .temat.bez-wiedzy > h2 { font-size: 14pt; }
.duza.sprawdzian .tab td { height: 9mm; }
.duza .tab th { font-size: 11pt; }
.duza .tab .opc, .duza .pol .pkt { font-size: 10.5pt; }
.duza .luka { height: 6.5mm; }
.duza .zad + .zad { margin-top: 3mm; }
`;

const STYL_EKRAN = `
body.ekran { background: #e9e3d8; }
.ekran .arkusz { width: 210mm; margin: 4mm auto 10mm; background: #fff; padding: 8mm 10mm; box-shadow: 0 1mm 4mm rgba(0,0,0,.15); }
.ekran .temat { break-inside: auto; }
.ekran .zadania { min-width: 0; }
.ekran .tab .wybor { flex-wrap: wrap; }
.ekran .luka { cursor: text; outline: none; font-family: 'Caveat'; font-weight: 700; font-size: 15pt; color: var(--nieb); line-height: 1; padding: 0 1mm; white-space: nowrap; }
.ekran .luka.dluga { white-space: normal; height: auto; min-height: 5.2mm; }
.ekran .luka:focus { background: #fff6cf; }
.ekran .luka.odp { color: var(--ziel); }
.ekran .podp { font-family: 'Caveat'; font-weight: 700; font-size: 14pt; color: var(--ziel); margin-left: 1.5mm; }
.ekran .opc, .ekran .sl { cursor: pointer; user-select: none; }
.ekran .opc.zakr { border-color: var(--nieb); background: #fff; }
.ekran .sl.podkr { text-decoration: underline 2px var(--nieb); text-underline-offset: 2px; }
.ekran .opc.dobrze { border-color: var(--ziel); background: #fff; }
.ekran .opc.zle { border-color: var(--czerw); text-decoration: line-through; }
.ekran .sl.dobrze { text-decoration: underline 2px var(--ziel); text-underline-offset: 2px; }
.ekran .sl.zle { text-decoration: line-through 2px var(--czerw); }
.ekran .pisz { margin-left: 2mm; outline: none; padding: 0 2mm; font-family: 'Caveat'; font-weight: 700; font-size: 17pt; color: var(--nieb); line-height: 8mm; overflow: hidden;
  background: repeating-linear-gradient(transparent 0, transparent calc(8mm - 1px), #b9a894 calc(8mm - 1px), #b9a894 8mm); }
.ekran .wzor { color: var(--ziel); }
.ekran .wzor .podkr { text-decoration-color: var(--ziel); }
.ekran .wzor .kolko { border-color: var(--ziel); }
.ekran .pokaz { float: right; margin-left: 2mm; font: 700 8.5pt 'Nunito', sans-serif; color: var(--szary); background: #fff; border: 1px solid var(--ramka); border-radius: 2mm; padding: .3mm 2mm; cursor: pointer; }
.ekran .pokaz.wl { color: #fff; background: var(--ziel); border-color: var(--ziel); }
.pasek { width: 210mm; margin: 3mm auto 0; display: flex; justify-content: flex-end; gap: 2mm; }
.pasek button { font: 700 10pt 'Nunito', sans-serif; background: #fff; color: var(--ciemny); border: 1px solid var(--ramka); border-radius: 2mm; padding: 1.5mm 3mm; cursor: pointer; box-shadow: 0 .5mm 2mm rgba(0,0,0,.12); }
.pasek button.wl { background: var(--ziel); border-color: var(--ziel); color: #fff; }
.pasek .odstep { flex: 1; }
.pasek .grupa-btn.wl { background: var(--roz); border-color: var(--roz); color: #fff; }
.ekran .arkusz[hidden] { display: none; }
.ekran .info-btn { float: right; margin-left: 2mm; font: 700 8.5pt 'Nunito', sans-serif; color: var(--k); background: #fff; border: 1px solid var(--k45); border-radius: 2mm; padding: .3mm 2mm; cursor: pointer; }
.ekran .info-btn.wl { color: #fff; background: var(--k); border-color: var(--k); }
.ekran .info[hidden] { display: none; }
/* Okno „Info”: reguła + jeden przykład rozwijany krok po kroku (zakreślacz przeciąga się po ==ważnych== słowach). */
#okno[hidden] { display: none; }
#okno { position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 50; display: flex; align-items: flex-start; justify-content: center; padding: 5vh 2mm 0; }
.okno-tlo { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(40, 30, 20, .45); }
.okno-karta { position: relative; width: 150mm; max-width: 96vw; background: #fff; border-radius: 4mm; border-top: 2.5mm solid var(--k); padding: 4mm 6mm 4mm; box-shadow: 0 2mm 8mm rgba(0,0,0,.25); animation: okno-wjazd .25s ease-out; }
@keyframes okno-wjazd { from { opacity: 0; transform: translateY(-4mm); } }
.okno-x { position: absolute; top: 2mm; right: 3mm; border: 0; background: none; font-size: 18pt; line-height: 1; color: var(--szary); cursor: pointer; }
.okno-tytul { font-family: 'Baloo 2'; font-weight: 800; font-size: 16pt; color: var(--k); line-height: 1.15; }
.okno-pol { font-weight: 800; font-size: 10.5pt; margin-top: .5mm; padding-right: 6mm; }
.okno-pol .nr { display: inline-block; background: var(--k); color: #fff; border-radius: 99px; padding: 0 1.8mm; font-size: 8.5pt; margin-right: .5mm; }
.okno-info { margin-top: 2mm; padding: 1.5mm 3mm; background: var(--k9); border-left: 3px solid var(--k); border-radius: 0 2mm 2mm 0; font-size: 10.5pt; }
.okno-info:empty { display: none; }
.okno-kroki { margin-top: 2.5mm; font-size: 13.5pt; line-height: 1.45; cursor: pointer; }
.okno-kroki:empty { display: none; }
.krok { opacity: 0; transform: translateY(2.5mm); transition: opacity .45s, transform .45s, border-color .3s; padding: .8mm 0 .8mm 3mm; border-left: 3px solid transparent; }
.krok.widac { opacity: 1; transform: none; }
.krok.teraz { border-left-color: var(--k); }
.krok mark { background: linear-gradient(#ffe066, #ffe066) no-repeat 0 0; background-size: 0% 100%; transition: background-size .7s .45s; }
.krok.widac mark { background-size: 100% 100%; }
.krok s { text-decoration-color: var(--czerw); text-decoration-thickness: 2px; color: var(--szary); }
.okno-dol { display: flex; justify-content: flex-end; gap: 2mm; margin-top: 3mm; }
.okno-dol button { font: 700 10pt 'Nunito', sans-serif; border-radius: 2mm; padding: 1.2mm 3.5mm; cursor: pointer; border: 1px solid var(--ramka); background: #fff; color: var(--ciemny); }
.okno-dol .okno-zamknij { background: var(--k); border-color: var(--k); color: #fff; }
.ekran .luka.dobrze { color: var(--ziel); background: #e9f7ef; }
.ekran .luka.zle { color: var(--czerw); text-decoration: line-through; }
.ekran .wstep { margin: 2mm 0 1mm; padding: 2mm 3mm; background: #fff6cf; border-radius: 2mm; font-size: 10pt; }
.pasek a.druk { font: 700 10pt 'Nunito', sans-serif; background: #fff; color: var(--ciemny); border: 1px solid var(--ramka); border-radius: 2mm; padding: 1.5mm 3mm; text-decoration: none; box-shadow: 0 .5mm 2mm rgba(0,0,0,.12); }
/* Telefon (ćwiczenia do domu): kartka bez szerokości A4, jedna kolumna, nic nie wystaje w bok. */
@media (max-width: 760px) {
  .ekran .arkusz { width: auto; margin: 2mm 0 6mm; padding: 4mm 3mm; }
  .pasek { width: auto; margin: 2mm 2mm 0; flex-wrap: wrap; }
  .ekran .gora { flex-wrap: wrap; }
  .ekran .gora h1, .ekran .gora .pod { white-space: normal; }
  .ekran .temat { grid-template-columns: 1fr; gap: 2mm; }
  .ekran .linie.k2, .ekran .linie.k3, .ekran .linie.k4 { grid-template-columns: 1fr; }
  .ekran .tab { display: block; overflow-x: auto; margin-left: 0; }
  .ekran .tab td .luka { min-width: 16mm !important; }
  .ekran .tab th { padding: .4mm 1.5mm; white-space: normal; }
  .ekran .opc { white-space: normal; }
  .ekran .luka.dluga, .ekran .pyt .o .luka { max-width: none; }
}
@media print { .pasek, .pokaz, .info-btn, .info, #okno { display: none; } body.ekran { background: #fff; } .ekran .arkusz { box-shadow: none; margin: 0; padding: 0; width: auto; } }
`;

// Wersja na projektor: klikanie, wpisywanie, odpowiedzi, stan zapisany w przeglądarce.
const SKRYPT_EKRAN = String.raw`
var karta = document.getElementById('karta'), KLUCZ_ZAPISU = '__KLUCZ__';
// Kartka A4 (210 mm = 794 px) + marginesy rozciągnięta na szerokość ekranu.
function dopasuj() { document.body.style.zoom = Math.max(1, Math.min(2.6, document.documentElement.clientWidth / 840)); }
window.addEventListener('resize', dopasuj); dopasuj();
try { var zapis = localStorage.getItem(KLUCZ_ZAPISU); if (zapis) karta.innerHTML = zapis; } catch (e) {}
var czas;
function zapisz() { clearTimeout(czas); czas = setTimeout(function () { try { localStorage.setItem(KLUCZ_ZAPISU, karta.innerHTML); } catch (e) {} }, 300); }
function norm(t) { return t.replace(/^np\.\s*/i, '').replace(/[\s.,!?…]+/g, ' ').trim().toLowerCase(); }
// „pszczoła / mrówka” - każda z odpowiedzi jest dobra.
function pasuje(wpis, odp) { return odp.split(' / ').concat([odp]).some(function (o) { return norm(wpis) === norm(o); }); }
function pokaz(zad, wl) {
  zad.querySelector('.pokaz').classList.toggle('wl', wl);
  zad.querySelectorAll('.luka').forEach(function (l) {
    var nast = l.nextSibling;
    if (nast && nast.classList && nast.classList.contains('podp')) nast.remove();
    if (l.classList.contains('odp')) { l.textContent = ''; l.classList.remove('odp'); }
    l.classList.remove('dobrze', 'zle');
    if (!wl) return;
    var odp = l.getAttribute('data-odp'), wpis = l.textContent.trim();
    if (!wpis) { l.textContent = odp; l.classList.add('odp'); }
    else if (pasuje(wpis, odp)) l.classList.add('dobrze');
    else {
      // Przy „np. ...” wpis nie jest błędem - obok tylko przykładowa odpowiedź do porównania.
      if (!/^np\./i.test(odp)) l.classList.add('zle');
      var s = document.createElement('span'); s.className = 'podp'; s.textContent = odp; l.after(s);
    }
  });
  zad.querySelectorAll('.opc, .sl').forEach(function (o) {
    var ok = o.hasAttribute('data-ok'), wybrane = o.classList.contains('zakr') || o.classList.contains('podkr');
    o.classList.toggle('dobrze', wl && ok);
    o.classList.toggle('zle', wl && !ok && wybrane);
  });
  var w = zad.querySelector(':scope > .wzor');
  if (w) w.remove();
  var t = zad.querySelector('template');
  if (wl && t) zad.appendChild(t.content.cloneNode(true));
}
karta.addEventListener('click', function (e) {
  var b = e.target.closest('.pokaz');
  if (b) { pokaz(b.closest('.zad'), !b.classList.contains('wl')); zapisz(); return; }
  var ib = e.target.closest('.info-btn');
  if (ib) { otworzInfo(ib.closest('.zad')); return; }
  var o = e.target.closest('.opc');
  if (o) { o.classList.toggle('zakr'); zapisz(); return; }
  var s = e.target.closest('.sl');
  if (s) { s.classList.toggle('podkr'); zapisz(); }
});
karta.addEventListener('input', zapisz);
// Okno „Info”: reguła i przykład krok po kroku. Kroki wchodzą same co chwilę, kliknięcie w nie przyspiesza.
var okno = document.getElementById('okno'), kroki = okno.querySelector('.okno-kroki'), zegar;
function nastepny() {
  clearTimeout(zegar);
  var ukryty = kroki.querySelector('.krok:not(.widac)');
  if (!ukryty) return;
  kroki.querySelectorAll('.teraz').forEach(function (k) { k.classList.remove('teraz'); });
  ukryty.classList.add('widac', 'teraz');
  if (kroki.querySelector('.krok:not(.widac)')) zegar = setTimeout(nastepny, 2200);
}
function odtworz() {
  kroki.querySelectorAll('.krok').forEach(function (k) { k.classList.remove('widac', 'teraz'); });
  clearTimeout(zegar); zegar = setTimeout(nastepny, 500);
}
function otworzInfo(zad) {
  var sekcja = zad.closest('.temat'), st = getComputedStyle(sekcja);
  okno.style.setProperty('--k', st.getPropertyValue('--k'));
  okno.style.setProperty('--k9', st.getPropertyValue('--k9'));
  var pol = zad.querySelector('.pol').cloneNode(true);
  pol.querySelectorAll('button, .pkt').forEach(function (b) { b.remove(); });
  okno.querySelector('.okno-pol').innerHTML = pol.innerHTML;
  var inf = zad.querySelector('.info');
  okno.querySelector('.okno-info').innerHTML = inf ? inf.innerHTML : '';
  var t = zad.querySelector('template.przyklad');
  kroki.innerHTML = '';
  if (t) kroki.appendChild(t.content.cloneNode(true));
  okno.querySelector('.okno-znowu').hidden = !t;
  okno.hidden = false;
  odtworz();
}
function zamknijInfo() { okno.hidden = true; clearTimeout(zegar); }
kroki.addEventListener('click', nastepny);
okno.querySelector('.okno-znowu').onclick = odtworz;
okno.querySelector('.okno-x').onclick = zamknijInfo;
okno.querySelector('.okno-zamknij').onclick = zamknijInfo;
okno.querySelector('.okno-tlo').onclick = zamknijInfo;
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !okno.hidden) zamknijInfo(); });
karta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.classList.contains('luka')) e.preventDefault(); });
var wszystko = document.getElementById('wszystko');
if (wszystko) wszystko.onclick = function () {
  var wl = !this.classList.contains('wl');
  this.classList.toggle('wl', wl); this.textContent = wl ? 'Ukryj odpowiedzi' : 'Pokaż wszystkie odpowiedzi';
  karta.querySelectorAll('.zad').forEach(function (z) { pokaz(z, wl); }); zapisz();
};
// Sprawdzian: na ekranie jedna grupa naraz.
var grupy = document.querySelectorAll('.grupa-btn');
function grupa(g) {
  grupy.forEach(function (b) { b.classList.toggle('wl', b.getAttribute('data-grupa') === g); });
  karta.querySelectorAll('.arkusz[data-grupa]').forEach(function (a) { a.hidden = a.getAttribute('data-grupa') !== g; });
  try { localStorage.setItem(KLUCZ_ZAPISU + ':grupa', g); } catch (e) {}
}
grupy.forEach(function (b) { b.onclick = function () { grupa(b.getAttribute('data-grupa')); window.scrollTo(0, 0); }; });
if (grupy.length) { var g0 = null; try { g0 = localStorage.getItem(KLUCZ_ZAPISU + ':grupa'); } catch (e) {} grupa(g0 || grupy[0].getAttribute('data-grupa')); }
document.getElementById('wyczysc').onclick = function () {
  if (!confirm('Wyczyścić wszystko, co jest wpisane?')) return;
  try { localStorage.removeItem(KLUCZ_ZAPISU); } catch (e) {}
  location.reload();
};
`;

const outDir = join(ROOT, 'output', 'materialy');
mkdirSync(outDir, { recursive: true });
for (const rozw of [false, true]) {
  const nazwa = rozw ? (KARTA.plikRozwiazania ?? `${KARTA.plik}-rozwiazania`) : KARTA.plik;
  const htmlPath = join(outDir, `${nazwa}.html`);
  writeFileSync(htmlPath, strona(rozw), 'utf-8');
  await drukujPdf(htmlPath, join(outDir, `${nazwa}.pdf`));
  console.log('Gotowe:', join(outDir, `${nazwa}.pdf`));
}
// Karta na projektor (tylko karta - sprawdzian nie może trafić do public/).
if (!KARTA.wersje) {
  ekran = true;
  const dir = join(ROOT, 'public', 'materialy', 'karty');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `${KARTA.plik}.html`), strona(false), 'utf-8');
  ekran = false;
  console.log('Gotowe:', join(dir, `${KARTA.plik}.html`));
}
// Ćwiczenia do domu: wersja do druku też publiczna (link z paska karty, ../<plik>.pdf).
if (KARTA.domowa) {
  copyFileSync(join(outDir, `${KARTA.plik}.pdf`), join(ROOT, 'public', 'materialy', `${KARTA.plik}.pdf`));
  console.log('Gotowe:', join(ROOT, 'public', 'materialy', `${KARTA.plik}.pdf`));
}
// Sprawdzian na projektor (do omówienia) - tylko output/, do prywatnego bucketu, nigdy public/.
if (KARTA.wersje) {
  ekran = true;
  writeFileSync(join(outDir, `${KARTA.plik}-projektor.html`), strona(false), 'utf-8');
  ekran = false;
  console.log('Gotowe:', join(outDir, `${KARTA.plik}-projektor.html`));
}
// Sprawdzian: dodatkowo osobny PDF dla każdej grupy (łatwiej drukować).
for (const w of KARTA.wersje ?? []) {
  const nazwa = `${KARTA.plik}-${w.grupa}`;
  const htmlPath = join(outDir, `${nazwa}.html`);
  writeFileSync(htmlPath, dokument(arkusz(w.tematy, false, w.grupa, w.duza)), 'utf-8');
  await drukujPdf(htmlPath, join(outDir, `${nazwa}.pdf`));
  console.log('Gotowe:', join(outDir, `${nazwa}.pdf`));
}
