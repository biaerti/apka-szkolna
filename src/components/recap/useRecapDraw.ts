// Silnik losowania i ocen: ktory wpis jest aktualnie "na tapecie", jego ocena
// (plus/kropka/plomba/pas), podpowiedzi, uwagi i cofanie ostatniej akcji.
// Wydzielone z useRecapSession.ts, zeby glowny hook nie przekraczal limitu
// dlugosci pliku - ten hook dostaje pule (PoolEntry[]) i funkcje pomocnicze
// od useAttendance/usePool, a sam zajmuje sie tylko przebiegiem pojedynczego
// losowania.
//
// Uwaga za zachowanie jest tylko zapisem do pozniejszego wpisu w dzienniku
// (zakladka "Uwagi") - nie zmienia niczego w kole, wiec cofniecie jej w
// undoLast to samo usuniecie zdarzenia.
//
// Wybor ucznia (kolo i "po kolei") jest ZAWSZE efektem akcji nauczyciela
// (Krec/Spacja albo "nastepny uczen") - zaden tryb nie wybiera nikogo sam z
// siebie (np. od razu po wejsciu na slajd, zaraz po ocenie czy po cofnieciu).
// Dawniej tryb "po kolei" mial wlasny efekt auto-wyboru - usuniety, bo
// zaznaczal pierwszego ucznia juz na starcie rundy, zanim ktokolwiek kliknal.
//
// Cofniecie ostatniej akcji (undoLast) dziala takze dla trybu bez ocen
// (markDoneNoGrade nie zapisuje RecapEvent) - lastAction pamieta wtedy tylko
// kogo cofnac z licznika uzyc, bez proby usuwania nieistniejacego zdarzenia.

import { useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from '../../data/store';
import type { RecapEvent, RecapResult, Settings, Student } from '../../data/types';
import {
  canPass,
  nextSequential,
  passesUsedThisMonth,
  wheelTargetAngle,
  type PoolEntry,
  type RecapMode,
} from '../../lib/recap';

/** 'sala' = losowanie na rozkladzie lawek (podswietlenie skacze po miejscach). */
export type PickMode = 'wheel' | 'sequential' | 'sala';

type LastActionKind = 'grade' | 'hint' | 'uwaga' | 'pick' | 'absent';

interface LastAction {
  /** Brak dla kind 'pick' - markDoneNoGrade nie zapisuje RecapEvent. */
  eventId?: string;
  studentId: string;
  kind: LastActionKind;
}

export interface UseRecapDrawArgs {
  classId: string;
  setId: string;
  /** Wszystkie wpisy rundy - rowniez te, ktore juz odpowiadaly. To one sa sektorami kola. */
  entries: PoolEntry[];
  /** Wpisy, ktore jeszcze moga byc wylosowane (entries bez `done`). */
  pool: PoolEntry[];
  bumpUsedCount: (studentId: string) => void;
  undoUsedCount: (studentId: string) => void;
  resetRound: () => void;
  currentQuestionId: string | undefined;
  randomOrder: boolean;
  advanceRandomQuestion: () => void;
  /**
   * Czy wylosowanie ucznia ma od razu przerzucic na kolejne pytanie. Domyslnie
   * true (tak dziala zwykla runda z losowymi pytaniami). Lekcja zapoznawcza
   * ustawia false: pytanie zostaje na ekranie po zakreceniu kolem, a zmienia
   * sie dopiero po "nastepne pytanie" (N) - inaczej dzieci nie zdazyly nawet
   * przeczytac pytania, ktore widzialy przed losowaniem.
   */
  advanceQuestionOnPick?: boolean;
  recapEvents: RecapEvent[];
  settings: Settings;
  initialPickMode: PickMode;
  initialGrading: boolean;
  /**
   * Tryb rundy - decyduje o zasadach oceniania (patrz src/lib/recap.ts):
   * 'powtorzeniowe' ocenia w pelni, 'po-lekcji' (stary tryb, tylko dla
   * nieodswiezonych lekcji) pozwalal tylko zyskac. 'demo' (lekcja zapoznawcza /
   * "Przedstaw się") nie korzysta z tego rozroznienia - tam `grading` jest i
   * tak wylaczone wyzej w drzewie.
   */
  recapMode: RecapMode;
  /**
   * Zapis nieobecnosci na dzisiejsza godzine klasy (useAttendance). Przycisk
   * "Nieobecny": wylosowana osoba nie dostaje oceny, nie jest skreslona z obiegu
   * kola - tylko dzis jest szara, a nastepnego dnia wraca do losowania.
   */
  setStudentAbsent?: (studentId: string, absent: boolean) => void;
}

export function useRecapDraw({
  classId,
  setId,
  entries,
  pool,
  bumpUsedCount,
  undoUsedCount,
  resetRound,
  currentQuestionId,
  randomOrder,
  advanceRandomQuestion,
  advanceQuestionOnPick = true,
  recapEvents,
  settings,
  initialPickMode,
  initialGrading,
  recapMode,
  setStudentAbsent,
}: UseRecapDrawArgs) {
  const addRecapEvent = useStore((s) => s.addRecapEvent);
  const removeRecapEvent = useStore((s) => s.removeRecapEvent);

  const [currentEntry, setCurrentEntry] = useState<PoolEntry | null>(null);
  const [graded, setGraded] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [wheelTarget, setWheelTarget] = useState(0);
  const [spinToken, setSpinToken] = useState(0);
  const [lastAction, setLastAction] = useState<LastAction | null>(null);
  const [pickMode, setPickMode] = useState<PickMode>(initialPickMode);
  const [grading, setGrading] = useState(initialGrading);
  /** Uczen, na ktorym ma wyladowac animacja trybu 'sala' (odpowiednik wheelTarget). */
  const [salaTargetId, setSalaTargetId] = useState<string | null>(null);

  // Wpis wylosowany, ale jeszcze nie ujawniony - kolo dopiero sie kreci.
  // Nazwisko ma sie pokazac DOPIERO, gdy kolo stanie (patrz handleSpinEnd),
  // inaczej dzieci czytaja wynik, zanim wskaznik dojedzie do sektora.
  const pendingEntryRef = useRef<PoolEntry | null>(null);

  const now = new Date();
  const currentStudent: Student | null = currentEntry?.student ?? null;
  const currentPassesUsed = currentStudent ? passesUsedThisMonth(recapEvents, currentStudent.id, now) : 0;
  const currentCanPass = currentStudent ? canPass(recapEvents, currentStudent.id, settings, now) : false;

  const canSpin = !spinning && (!currentEntry || graded) && pool.length > 0;

  function recordEvent(studentId: string, result: RecapResult) {
    return addRecapEvent({ studentId, classId, questionSetId: setId, questionId: currentQuestionId, result });
  }

  function applyPick(entry: PoolEntry) {
    setGraded(false);
    setCurrentEntry(entry);
    if (randomOrder && advanceQuestionOnPick) advanceRandomQuestion();
  }

  // Zawsze najswiezsza wersja applyPick - handleSpinEnd trafia do <Wheel> raz,
  // na starcie animacji, wiec nie moze zamykac starej kopii funkcji.
  const applyPickRef = useRef(applyPick);
  applyPickRef.current = applyPick;

  function spin() {
    if (!canSpin) return;
    // Losujemy sposrod wpisow, ktore jeszcze nie odpowiadaly (`pool`), ale kat
    // liczymy wzgledem PELNEJ listy sektorow (`entries`) - na kole zostaja tez
    // ci, ktorzy juz byli (na czerwono), wiec indeks z puli nie jest indeksem
    // sektora.
    const poolIdx = Math.min(pool.length - 1, Math.floor(Math.random() * pool.length));
    const entry = pool[poolIdx];
    pendingEntryRef.current = entry;
    setSpinning(true);
    if (pickMode === 'sala') {
      // Rozklad klasy nie ma kata - SeatingPicker dostaje cel wprost i sam
      // prowadzi animacje skaczacego podswietlenia, konczac ja handleSpinEnd.
      setSalaTargetId(entry.student.id);
    } else {
      const sectorIdx = entries.findIndex((en) => en.key === entry.key);
      setWheelTarget(wheelTargetAngle(Math.max(0, sectorIdx), entries.length, 5, Math.random));
    }
    setSpinToken((t) => t + 1);
  }

  const handleSpinEnd = useCallback(() => {
    setSpinning(false);
    const entry = pendingEntryRef.current;
    pendingEntryRef.current = null;
    if (entry) applyPickRef.current(entry);
  }, []);

  // Bezpiecznik: gdy w trakcie animacji nauczyciel przelaczy tryb wyboru,
  // dotychczasowy animator (kolo albo rozklad klasy) znika z ekranu i nigdy
  // nie zglosi konca animacji - konczymy ja recznie, zeby wylosowana osoba
  // nie utknela w zawieszeniu.
  const prevPickModeRef = useRef(pickMode);
  useEffect(() => {
    if (prevPickModeRef.current === pickMode) return;
    prevPickModeRef.current = pickMode;
    if (spinning) handleSpinEnd();
  }, [pickMode, spinning, handleSpinEnd]);

  /**
   * Zdejmuje z ekranu ucznia, ktory ma juz wpisana ocene (np. przy przejsciu do
   * kolejnego pytania) - zeby nowe pytanie nie wisialo pod nazwiskiem poprzedniej
   * osoby. Uczen bez oceny zostaje: nauczyciel po prostu zmienil mu pytanie.
   */
  function clearGradedStudent() {
    if (!currentEntry || !graded) return;
    setCurrentEntry(null);
    setGraded(false);
  }

  /** Wybiera kolejny wpis wg numeru z dziennika (tryb "po kolei") - bez animacji. */
  function pickSequentialStudent() {
    if (!canSpin) return;
    const entry = nextSequential(pool);
    if (!entry) return;
    applyPick(entry);
  }

  /** Wybiera kolejny wpis zgodnie z aktualnym trybem (kolo / po kolei). */
  function pickNext() {
    if (pickMode === 'sequential') pickSequentialStudent();
    else spin();
  }

  function grade(result: Extract<RecapResult, 'plus' | 'kropka' | 'plomba' | 'pass'>) {
    if (!currentEntry || graded) return;
    // Stary tryb po-lekcji (patrz src/lib/recap.ts): jedyna ocena to plus - nie
    // ma kropki, plomby ani pasa (przycisk "Dalej" zamiast nich - patrz markDoneNoGrade).
    if (recapMode !== 'powtorzeniowe' && result !== 'plus') return;
    const studentId = currentEntry.student.id;
    const event = recordEvent(studentId, result);
    setLastAction({ eventId: event.id, studentId, kind: 'grade' });
    bumpUsedCount(studentId);
    setGraded(true);
  }

  /** Uczen inny niz aktualnie losowany podpowiadal - plomba dla niego. */
  function addHint(otherStudentId: string) {
    const event = recordEvent(otherStudentId, 'hint_plomba');
    setLastAction({ eventId: event.id, studentId: otherStudentId, kind: 'hint' });
  }

  /**
   * Uwaga dla wskazanego ucznia - przypominajka do wpisania w dzienniku, z
   * trescia od nauczyciela ("przeszkadza na lekcji"). Bez skutkow w kole.
   */
  function addUwaga(studentId: string, note?: string) {
    const event = addRecapEvent({
      studentId,
      classId,
      questionSetId: setId,
      questionId: currentQuestionId,
      result: 'uwaga',
      note: note?.trim() || undefined,
    });
    setLastAction({ eventId: event.id, studentId, kind: 'uwaga' });
  }

  /**
   * Tryb bez ocen ("Oceniaj: nie"): przenosi wpis do puli "juz byl" BEZ zapisu
   * RecapEvent i od razu odblokowuje wybor nastepnego ucznia.
   */
  function markDoneNoGrade() {
    if (!currentEntry) return;
    const studentId = currentEntry.student.id;
    bumpUsedCount(studentId);
    setLastAction({ studentId, kind: 'pick' });
    setCurrentEntry(null);
    setGraded(false);
  }

  /**
   * Wylosowanej osoby nie ma w klasie: bez oceny i bez skreslenia - zapis
   * nieobecnosci na dzis (szary sektor), a kolo od razu pozwala krecic dalej.
   */
  function markAbsent() {
    if (!currentEntry || graded || !setStudentAbsent) return;
    const studentId = currentEntry.student.id;
    setStudentAbsent(studentId, true);
    setLastAction({ studentId, kind: 'absent' });
    setCurrentEntry(null);
    setGraded(false);
  }

  function undoLast() {
    if (!lastAction) return;
    if (lastAction.kind === 'absent') setStudentAbsent?.(lastAction.studentId, false);
    if (lastAction.eventId) removeRecapEvent(lastAction.eventId);
    if (lastAction.kind === 'grade' || lastAction.kind === 'pick') {
      undoUsedCount(lastAction.studentId);
      setCurrentEntry(null);
      setGraded(false);
    }
    // 'uwaga' i 'hint' nie potrzebuja nic wiecej - wystarczy usuniecie zdarzenia.
    setLastAction(null);
  }

  function startNewRound() {
    // Uwagi zostaja - to zapis do dziennika, a nie stan rundy.
    resetRound();
    setCurrentEntry(null);
    setGraded(false);
  }

  return {
    currentEntry,
    currentStudent,
    graded,
    spinning,
    wheelTarget,
    salaTargetId,
    spinToken,
    canSpin,
    spin,
    pickMode,
    setPickMode,
    pickSequentialStudent,
    pickNext,
    grading,
    setGrading,
    markDoneNoGrade,
    markAbsent,
    canMarkAbsent: !!setStudentAbsent,
    clearGradedStudent,
    handleSpinEnd,
    grade,
    addHint,
    addUwaga,
    undoLast,
    canUndo: !!lastAction,
    startNewRound,
    currentPassesUsed,
    currentCanPass,
    recapMode,
  };
}
