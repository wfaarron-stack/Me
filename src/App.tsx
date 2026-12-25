import { useEffect, useRef, useState } from 'react';
import { CapabilitiesAndProof } from './components/CapabilitiesAndProof';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectLightbox } from './components/ProjectLightbox';
import { SelectedWorks } from './components/SelectedWorks';
import { BUDGET_OPTIONS, PROJECTS } from './data/studioData';
import type {
  Discipline,
  FilterOption,
  InquiryDraft,
  Project,
} from './types/portfolio';

const SAVED_STORAGE_KEY = 'funicula_saved_projects_v1';
const DRAFT_STORAGE_KEY = 'funicula_inquiry_draft_v1';

const DEFAULT_DRAFT: InquiryDraft = {
  name: '',
  email: '',
  discipline: 'Multidisciplinary',
  budget: BUDGET_OPTIONS[1],
  message: '',
};

function readInitialSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

function readInitialDraft(): InquiryDraft {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return DEFAULT_DRAFT;
    const parsed = JSON.parse(raw) as Partial<InquiryDraft>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      discipline: parsed.discipline || 'Multidisciplinary',
      budget:
        typeof parsed.budget === 'string' && parsed.budget
          ? parsed.budget
          : BUDGET_OPTIONS[1],
      message: typeof parsed.message === 'string' ? parsed.message : '',
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(readInitialSavedIds);
  const [inquiryDraft, setInquiryDraft] =
    useState<InquiryDraft>(readInitialDraft);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify(inquiryDraft)
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [inquiryDraft]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const handleToggleSave = (projectId: string) => {
    const project = PROJECTS.find((p) => p.id === projectId);
    setSavedIds((prev) => {
      const exists = prev.includes(projectId);
      const next = exists
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId];
      if (project) {
        showToast(
          exists
            ? `Removed ${project.title}`
            : `Saved ${project.title} to shortlist`
        );
      }
      return next;
    });
  };

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleInquireSimilar = (discipline: Discipline) => {
    setSelectedProject(null);
    setInquiryDraft((prev) => ({
      ...prev,
      discipline,
    }));
    window.setTimeout(scrollToContact, 80);
  };

  const handleResetDraft = () => {
    setInquiryDraft(DEFAULT_DRAFT);
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar onStartProject={scrollToContact} />

      <main>
        <Hero onStartProject={scrollToContact} />

        <SelectedWorks
          projects={PROJECTS}
          activeFilter={activeFilter}
          savedIds={savedIds}
          onFilterChange={setActiveFilter}
          onSelectProject={setSelectedProject}
          onToggleSave={handleToggleSave}
        />

        <CapabilitiesAndProof />

        <ContactSection
          draft={inquiryDraft}
          onDraftChange={setInquiryDraft}
          onResetDraft={handleResetDraft}
          onNotify={showToast}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />

      <ProjectLightbox
        project={selectedProject}
        allProjects={PROJECTS}
        isSaved={selectedProject ? savedIds.includes(selectedProject.id) : false}
        onClose={() => setSelectedProject(null)}
        onNavigate={setSelectedProject}
        onToggleSave={handleToggleSave}
        onInquireSimilar={handleInquireSimilar}
      />

      {/* Quiet transient toast for user actions */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-in-up fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-[#111827] px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
