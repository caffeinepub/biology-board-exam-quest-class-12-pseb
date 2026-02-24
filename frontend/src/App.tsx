import { createRouter, RouterProvider } from '@tanstack/react-router';
import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import KingdomMap from './pages/KingdomMap';
import ChapterMission from './pages/ChapterMission';
import RapidRevision from './pages/RapidRevision';
import Quiz from './pages/Quiz';
import BoardExamPrediction from './pages/BoardExamPrediction';
import NightBeforeExam from './pages/NightBeforeExam';
import DailyStreak from './pages/DailyStreak';
import MistakeTracker from './pages/MistakeTracker';
import TimerMode from './pages/TimerMode';
import BoardPaperSimulation from './pages/BoardPaperSimulation';
import { KingdomId } from './lib/gameData';

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const kingdomRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/kingdom/$kingdomId',
  component: function KingdomPage() {
    const { kingdomId } = kingdomRoute.useParams();
    return <KingdomMap kingdomId={kingdomId as KingdomId} />;
  },
});

const chapterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/chapter/$chapterId',
  component: function ChapterPage() {
    const { chapterId } = chapterRoute.useParams();
    return <ChapterMission chapterId={chapterId} />;
  },
});

const rapidRevisionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/revision/$chapterId',
  component: function RevisionPage() {
    const { chapterId } = rapidRevisionRoute.useParams();
    return <RapidRevision chapterId={chapterId} />;
  },
});

const quizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/quiz/$chapterId',
  component: function QuizPage() {
    const { chapterId } = quizRoute.useParams();
    return <Quiz chapterId={chapterId} />;
  },
});

const boardExamPredictionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/prediction',
  component: BoardExamPrediction,
});

const nightBeforeExamRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/night-before',
  component: NightBeforeExam,
});

const dailyStreakRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/streak',
  component: DailyStreak,
});

const mistakeTrackerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/mistakes',
  component: MistakeTracker,
});

const timerModeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/timer',
  component: TimerMode,
});

const boardPaperRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/board-paper',
  component: BoardPaperSimulation,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  kingdomRoute,
  chapterRoute,
  rapidRevisionRoute,
  quizRoute,
  boardExamPredictionRoute,
  nightBeforeExamRoute,
  dailyStreakRoute,
  mistakeTrackerRoute,
  timerModeRoute,
  boardPaperRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
