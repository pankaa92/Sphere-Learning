import React, { useEffect, useState } from 'react';
import './i18n';
import { ThemeProvider } from './contexts/ThemeContext';
import { Navbar, MobileBottomNav, type AppRoute } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/Home/HomePage';
import { ExplorePage } from './pages/Explore/ExplorePage';
import { GeneratePage } from './pages/Generate/GeneratePage';
import { MyLessonsPage } from './pages/MyLessons/MyLessonsPage';
import { LessonPlayerPage } from './pages/Lesson/LessonPlayerPage';

function parseHashRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === '/') return { page: 'home' };
  if (hash === '/about') return { page: 'home', section: 'about' };
  const [pathPart, queryPart] = hash.split('?');
  const params = new URLSearchParams(queryPart || '');

  if (pathPart.startsWith('/lesson/')) {
    const lessonId = decodeURIComponent(pathPart.slice('/lesson/'.length));
    if (lessonId) return { page: 'lesson', lessonId };
  }
  if (pathPart === '/explore') {
    return { page: 'explore', category: params.get('category') || undefined };
  }
  if (pathPart === '/generate') {
    const lang = params.get('lang') === 'hi' ? 'hi' : 'en';
    return {
      page: 'generate',
      initialTopic: params.get('topic') || undefined,
      initialLang: lang,
    };
  }
  if (pathPart === '/my-lessons') {
    return { page: 'my-lessons' };
  }
  return { page: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'explore':
      return route.category ? `#/explore?category=${encodeURIComponent(route.category)}` : '#/explore';
    case 'generate': {
      const qs = new URLSearchParams();
      if (route.initialTopic) qs.set('topic', route.initialTopic);
      if (route.initialLang) qs.set('lang', route.initialLang);
      const str = qs.toString();
      return str ? `#/generate?${str}` : '#/generate';
    }
    case 'my-lessons':
      return '#/my-lessons';
    case 'lesson':
      return `#/lesson/${encodeURIComponent(route.lessonId)}`;
    case 'home':
    default:
      return route.section === 'about' ? '#/about' : '#/';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(parseHashRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    if (!(nextRoute.page === 'home' && nextRoute.section === 'about')) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  return (
    <ThemeProvider>
      <div
        className={`min-h-screen flex flex-col bg-[#F5F0EB] dark:bg-[#0B1020] text-[#191919] dark:text-[#F1F5F9] ${
          route.page !== 'lesson' ? 'pb-14 md:pb-0' : ''
        }`}
      >
        <Navbar currentRoute={route} onNavigate={navigate} />

        <div className="flex-1 min-w-0">
          {route.page === 'home' && (
            <HomePage onNavigate={navigate} focusSection={route.section} />
          )}

          {route.page === 'explore' && (
            <ExplorePage
              initialCategory={route.category}
              onOpenLesson={(lessonId) => navigate({ page: 'lesson', lessonId })}
              onGenerateTopic={(topic, lang) =>
                navigate({ page: 'generate', initialTopic: topic, initialLang: lang })
              }
            />
          )}

          {route.page === 'generate' && (
            <GeneratePage
              initialTopic={route.initialTopic}
              initialLang={route.initialLang}
              onLessonGenerated={(lessonId) => navigate({ page: 'lesson', lessonId })}
              onBrowseDemos={() => navigate({ page: 'explore' })}
            />
          )}

          {route.page === 'my-lessons' && (
            <MyLessonsPage
              onOpenLesson={(lessonId) => navigate({ page: 'lesson', lessonId })}
              onNavigateGenerate={() => navigate({ page: 'generate' })}
            />
          )}

          {route.page === 'lesson' && (
            <LessonPlayerPage
              lessonId={route.lessonId}
              onNavigateBack={() => navigate({ page: 'explore' })}
            />
          )}
        </div>

        <Footer onNavigate={navigate} />
        <MobileBottomNav currentRoute={route} onNavigate={navigate} />
      </div>
    </ThemeProvider>
  );
}
