// Skroty klawiaturowe ekranu powtorki. Wydzielone z RecapSession.tsx, zeby
// komponent zmiescil sie w limicie 250 linii.
//
// Spacja = losuj/nastepny, Enter = gotowe-nastepny (tryb bez ocen). W trybie
// ocen klawisze 1-2 zaleza od trybu rundy (recapMode, patrz src/lib/recap.ts):
// - powtorzeniowe: 1/2/3 = dobrze/kropka/plomba, 4 = nieobecny (bez skreslenia),
// - po-lekcji (stary tryb, tylko dla starych danych - patrz src/lib/recap.ts):
//   1 = dobrze, 2 = dalej (jak Enter w trybie bez ocen) - to jedyne dwa
//   przyciski, ten tryb nigdy nie dawal plomby.
// N = nastepne pytanie, O = pokaz odpowiedz, Ctrl+Z = cofnij ostatnia akcje,
// F = pelny ekran, Esc = zakoncz.

import { useEffect, useRef } from 'react';
import type { RecapSessionState } from './useRecapSession';

export function useRecapKeys(
  session: RecapSessionState,
  embedded: boolean | undefined,
  onExit: () => void,
  onToggleFullscreen: () => void,
  disabled = false,
) {
  const sessionRef = useRef(session);
  sessionRef.current = session;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (disabled) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      const s = sessionRef.current;
      // Ctrl+Z = cofnij ostatnia akcje - to samo, co przycisk w pasku.
      if ((e.key === 'z' || e.key === 'Z') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (s.canUndo) s.undoLast();
        return;
      }
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        if (s.canSpin) s.pickNext();
      } else if (e.key === 'Enter') {
        if (!s.grading && s.currentStudent) s.markDoneNoGrade();
        else if (s.grading && s.recapMode !== 'powtorzeniowe' && s.currentStudent && !s.graded) s.markDoneNoGrade();
      } else if (e.key === '1') {
        if (s.grading) s.grade('plus');
      } else if (e.key === '2') {
        if (!s.grading) return;
        if (s.recapMode === 'powtorzeniowe') s.grade('kropka');
        else if (s.currentStudent && !s.graded) s.markDoneNoGrade();
      } else if (e.key === '3') {
        if (s.grading && s.recapMode === 'powtorzeniowe') s.grade('plomba');
      } else if (e.key === '4') {
        // Nieobecny: bez oceny i bez skreslenia, dzis szary na kole.
        if (s.grading) s.markAbsent();
      } else if (e.key === 'n' || e.key === 'N') {
        s.nextQuestion();
      } else if (e.key === 'o' || e.key === 'O') {
        s.setShowAnswer((v) => !v);
      } else if (e.key === 'f' || e.key === 'F') {
        onToggleFullscreen();
      } else if (e.key === 'Escape') {
        onExit();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled, embedded]);
}
