import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import './index.css';

// Telefon (APK z Capacitora) sluzy do widoku Sala, a WebView zawsze startuje
// na "/". Podmieniamy trase jeszcze przed pierwszym renderem, zeby nie mignal
// pulpit. W przegladarce isNativePlatform() jest false i nic sie nie dzieje.
if (Capacitor.isNativePlatform() && window.location.pathname === '/') {
  window.history.replaceState(null, '', '/sala');
}

// Plywajacy panel desktopowy (trasa /panel, folder desktop/): okno Tauri jest
// przezroczyste i bez ramki, wiec tlo strony musi zniknac JUZ przy starcie -
// zanim zamontuje sie Panel. Przed zalogowaniem widac tu ekran AuthGate, ktory
// o oknie nic nie wie; stad tez pasek z przeciaganiem i krzyzykiem.
const jestPanel = window.location.pathname.startsWith('/panel');
const jestDziennik = window.location.pathname.startsWith('/dziennik');
if (jestPanel) {
  document.documentElement.classList.add('panel-tryb');
}

if (jestDziennik) {
  document.body.insertBefore(
    document.createComment(`
THESIS: Jedna godzina planu staje się kompletnym wpisem do dziennika; ekran odrzuca rozrzucone formularze i podwójne przepisywanie.
OWN-WORLD: Jasne neutralne pole istniejącej apki, cienkie linie, indygo dla działania, semantyczna zieleń, czerwień i bursztyn wyłącznie dla frekwencji.
STORY: Nauczyciel potwierdza godzinę i materiał, zaznacza wyjątki, sprawdza podsumowanie i przekazuje paczkę do zalogowanej karty VULCANA.
FIRST VIEWPORT: Desktop pokazuje wybór lekcji nad listą frekwencji; telefon układa te same decyzje pionowo, a stała akcja pozostaje przy dolnej krawędzi.
FORM: Operacyjny arkusz jednej lekcji, pozycja 6; seed key 61bd9dc5. Incumbent product world is a user-pinned constraint.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
    `),
    document.body.firstChild,
  );
}

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Brak elementu #root w index.html');
}

// Portal ucznia (/uczen, stary adres /dyktando) - bez logowania nauczyciela, bez
// synchronizacji i bez reszty apki (osobny, maly kawalek JS na telefon ucznia).
// Uczen loguje sie loginem i haslem z kartki (src/pages/portal/Portal.tsx).
const jestPortal = /^\/(uczen|dyktando)(\/|$)/.test(window.location.pathname);
// Kurs "Polski od zera" (/od-zera) - tak samo osobno, to samo konto co w portalu.
const jestOdZera = /^\/od-zera(\/|$)/.test(window.location.pathname);
// Quiz na zywo (/gra) - telefon ucznia: PIN z tablicy i nick, bez konta.
const jestGra = /^\/gra(\/|$)/.test(window.location.pathname);
const root = ReactDOM.createRoot(rootEl);

if (jestGra) {
  void import('./pages/gra/Gra').then(({ Gra }) => {
    root.render(
      <React.StrictMode>
        <Gra />
      </React.StrictMode>,
    );
  });
} else if (jestOdZera) {
  void import('./pages/odzera/OdZera').then(({ OdZera }) => {
    root.render(
      <React.StrictMode>
        <OdZera />
      </React.StrictMode>,
    );
  });
} else if (jestPortal) {
  void import('./pages/portal/Portal').then(({ Portal }) => {
    root.render(
      <React.StrictMode>
        <Portal />
      </React.StrictMode>,
    );
  });
} else {
  void Promise.all([
    import('./App'),
    import('./components/layout/AuthGate'),
    import('./components/panel/PanelPasek'),
  ]).then(([{ default: App }, { AuthGate }, { PanelPasek }]) => {
    root.render(
      <React.StrictMode>
        <BrowserRouter>
          {jestPanel && <PanelPasek />}
          <AuthGate>
            <App />
          </AuthGate>
        </BrowserRouter>
      </React.StrictMode>,
    );
  });
}
