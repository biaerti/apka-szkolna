import { Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { Dashboard } from './pages/Dashboard';
import { Classes } from './pages/Classes';
import { ClassDetail } from './pages/ClassDetail';
import { Questions } from './pages/Questions';
import { QuestionSetDetail } from './pages/QuestionSetDetail';
import { RecapScreen } from './pages/RecapScreen';
import { Lessons } from './pages/Lessons';
import { LessonEditor } from './pages/LessonEditor';
import { LessonPresent } from './pages/LessonPresent';
import { Meetings } from './pages/Meetings';
import { MeetingDetail } from './pages/MeetingDetail';
import { Quizzes } from './pages/Quizzes';
import { QuizDetail } from './pages/QuizDetail';
import { QuizPresent } from './pages/QuizPresent';
import { QuizNaZywo } from './pages/QuizNaZywo';
import { QuizPrint } from './pages/QuizPrint';
import { PracePrint } from './pages/PracePrint';
import { Mikolajki } from './pages/Mikolajki';
import { Timetable } from './pages/Timetable';
import { Uwagi } from './pages/Uwagi';
import { SettingsPage } from './pages/Settings';
import { Podstawa } from './pages/Podstawa';
import { Lektury } from './pages/Lektury';
import { Gry } from './pages/Gry';
import { Zastepstwa } from './pages/Zastepstwa';
import { ZadaniaDomowe } from './pages/ZadaniaDomowe';
import { LekturyPrint } from './pages/LekturyPrint';
import { ModulePlaceholder } from './pages/ModulePlaceholder';
import { RulesPrint } from './pages/RulesPrint';
import { Dokumenty } from './pages/Dokumenty';
import { DocPrint } from './pages/DocPrint';
import { Panel } from './pages/Panel';
import { Stoper } from './pages/Stoper';
import { LessonNotesPrint } from './pages/LessonNotesPrint';
import { Journal } from './pages/Journal';
import { Sala } from './pages/Sala';
import { WazneInfoPage } from './pages/WazneInfo';
import { TablicaDzialu } from './pages/TablicaDzialu';
import { AutoVulcanUwaga } from './components/uwagi/AutoVulcanUwaga';
import { AutoRefreshMaterials } from './components/lessons/AutoRefreshMaterials';
import { RemoveRemedialLessons } from './components/lessons/RemoveRemedialLessons';
import { DutyAlarm } from './components/timetable/DutyAlarm';
import { AsystentNagrod } from './components/portal/AsystentNagrod';

export default function App() {
  return (
    <>
      {/* Poza trasami: pull zdarzen, auto-wpis uwag do VULCANA i nasluch
          "zapisane" maja dzialac tez na ekranach prezentacji, gdzie AppShell
          (a z nim popup uwag) jest odmontowany. */}
      <AutoVulcanUwaga />
      {/* Gotowe materialy odswiezaja sie same po zmianie w kodzie. */}
      <AutoRefreshMaterials />
      <RemoveRemedialLessons />
      {/* Alarm dyzuru - na kazdym ekranie, tez w prezentacji. */}
      <DutyAlarm />
      {/* Asystent nagrod z portalu ucznia: Ctrl+K na kazdym ekranie, tez w prezentacji. */}
      <AsystentNagrod />
      <Routes>
      {/* Ekrany projektora - bez paska bocznego, pelny ekran */}
      {/* Trasa zostaje: uruchamia ja slajd "recap" w prezentacji lekcji (LessonPresent) */}
      <Route path="/powtorka/:classId/:setId" element={<RecapScreen />} />
      <Route path="/lekcje/:id/pokaz/:classId" element={<LessonPresent />} />
      <Route path="/lekcje/:id/pokaz" element={<LessonPresent />} />
      <Route path="/kartkowki/:id/pokaz" element={<QuizPresent />} />
      {/* Quiz na zywo jak Kahoot (uczniowie na telefonach pod /gra) */}
      <Route path="/quiz/:zestaw" element={<QuizNaZywo />} />
      <Route path="/kartkowki/:id/druk" element={<QuizPrint />} />
      <Route path="/klasy/:id/pisanie/druk" element={<PracePrint />} />
      <Route path="/klasy/:id/mikolajki" element={<Mikolajki />} />
      {/* Plywajacy panel desktopowy (folder desktop/) - kolo nad multipodrecznikiem */}
      <Route path="/panel" element={<Panel />} />
      {/* Wydruk zasad - bez paska bocznego, wlasny uklad A4 */}
      <Route path="/zasady/druk" element={<RulesPrint />} />
      {/* PSO, plan rozwoju itp. - tresc w src/data/dokumenty.ts */}
      <Route path="/dokumenty/:slug" element={<DocPrint />} />
      <Route path="/lekcje/notatki/druk" element={<LessonNotesPrint />} />
      <Route path="/lektury/druk" element={<LekturyPrint />} />
      {/* Tablica dzialu (Excalidraw) na projektor - mapa wiedzy rocznika i miejsce do rysowania */}
      <Route path="/tablica" element={<TablicaDzialu />} />
      {/* Stoper do godziny na projektor (np. sprawdzian do 9:40) */}
      <Route path="/stoper" element={<Stoper />} />

      <Route element={<AppShell />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/klasy" element={<Classes />} />
        <Route path="/klasy/:id" element={<ClassDetail />} />
        <Route path="/pytania" element={<Questions />} />
        <Route path="/pytania/:id" element={<QuestionSetDetail />} />
        <Route path="/lekcje" element={<Lessons />} />
        <Route path="/lekcje/:id/edytuj" element={<LessonEditor />} />
        <Route path="/uwagi" element={<Uwagi />} />
        <Route path="/kartkowki" element={<Quizzes />} />
        <Route path="/kartkowki/:id" element={<QuizDetail />} />
        <Route path="/plan" element={<Timetable />} />
        <Route path="/dziennik" element={<Journal />} />
        {/* Lawki na telefonie: plus / plomba / uwaga jednym tapem (docs/PLAN-sala-lawki-uwagi.md) */}
        <Route path="/sala" element={<Sala />} />
        <Route path="/sala/:classId" element={<Sala />} />
        <Route path="/zebrania" element={<Meetings />} />
        <Route path="/zebrania/:id" element={<MeetingDetail />} />
        {/* Punkty dla rodzicow z maili (szkola@klippi.pl) -> paczki na WhatsAppa */}
        <Route path="/info" element={<WazneInfoPage />} />
        <Route path="/dokumenty" element={<Dokumenty />} />
        <Route path="/podstawa" element={<Podstawa />} />
        <Route path="/lektury" element={<Lektury />} />
        <Route path="/gry" element={<Gry />} />
        <Route path="/zastepstwa" element={<Zastepstwa />} />
        <Route path="/zadania" element={<ZadaniaDomowe />} />
        <Route path="/ustawienia" element={<SettingsPage />} />
        <Route path="*" element={<ModulePlaceholder title="Nie znaleziono strony" />} />
      </Route>
      </Routes>
    </>
  );
}
