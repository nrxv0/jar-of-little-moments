import { useState, useEffect } from 'react';
import { ActiveTab, Memory, Collection, JarPersonalization } from './types';
import {
  getStoredMemories,
  saveStoredMemories,
  getStoredCollections,
  saveStoredCollections,
  resetToDefaults,
  getStoredPersonalization,
  saveStoredPersonalization,
  resetStoredPersonalization,
} from './utils/storage';
import { DEFAULT_PERSONALIZATION } from './data/personalization';
import { getEffectiveTheme, applyThemeToCssVariables } from './utils/theme';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MemoryModal } from './components/MemoryModal';
import { AddMemoryModal } from './components/AddMemoryModal';
import { SettingsModal } from './components/SettingsModal';
import { MyJarView } from './components/views/MyJarView';
import { JournalView } from './components/views/JournalView';
import { CalendarView } from './components/views/CalendarView';
import { SurpriseMeView } from './components/views/SurpriseMeView';
import { CollectionsView } from './components/views/CollectionsView';
import { AboutView } from './components/views/AboutView';
import { playChime } from './utils/audio';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('my-jar');
  const [memories, setMemories] = useState<Memory[]>(() => {
    try {
      return getStoredMemories();
    } catch {
      return [];
    }
  });
  const [collections, setCollections] = useState<Collection[]>(() => {
    try {
      return getStoredCollections();
    } catch {
      return [];
    }
  });

  const [personalization, setPersonalization] = useState<JarPersonalization>(() => {
    try {
      return getStoredPersonalization();
    } catch {
      return DEFAULT_PERSONALIZATION;
    }
  });

  // Apply full theme variables to DOM on load and whenever palette or atmosphere changes
  useEffect(() => {
    const theme = getEffectiveTheme(personalization.palette, personalization.atmosphere);
    applyThemeToCssVariables(theme, personalization.atmosphere);
  }, [personalization.palette, personalization.atmosphere]);

  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [initialPromptForAdd, setInitialPromptForAdd] = useState<string | undefined>(undefined);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Save memories to storage whenever updated
  const updateMemories = (newMemories: Memory[]) => {
    setMemories(newMemories);
    saveStoredMemories(newMemories);
  };

  // Save collections to storage whenever updated
  const updateCollections = (newCollections: Collection[]) => {
    setCollections(newCollections);
    saveStoredCollections(newCollections);
  };

  // Save personalization whenever updated
  const handleUpdatePersonalization = (newPersonalization: JarPersonalization) => {
    setPersonalization(newPersonalization);
    saveStoredPersonalization(newPersonalization);
  };

  const handleResetPersonalization = () => {
    const defaults = resetStoredPersonalization();
    setPersonalization(defaults);
  };

  const handleAddMemory = (newMemory: Memory) => {
    const updated = [newMemory, ...memories];
    updateMemories(updated);
  };

  const handleToggleFavorite = (id: string) => {
    const updated = memories.map((m) =>
      m.id === id ? { ...m, favorited: !m.favorited } : m
    );
    updateMemories(updated);
    if (selectedMemory && selectedMemory.id === id) {
      setSelectedMemory((prev) => (prev ? { ...prev, favorited: !prev.favorited } : null));
    }
  };

  const handleDeleteMemory = (id: string) => {
    const updated = memories.filter((m) => m.id !== id);
    updateMemories(updated);
  };

  const handleCreateCollection = (newCol: Collection) => {
    const updated = [...collections, newCol];
    updateCollections(updated);
  };

  const handleDeleteCollection = (collectionId: string) => {
    const updatedCollections = collections.filter((c) => c.id !== collectionId);
    updateCollections(updatedCollections);
    // Preserve memories and move them to uncategorized
    const updatedMemories = memories.map((m) =>
      m.collectionId === collectionId ? { ...m, collectionId: undefined } : m
    );
    updateMemories(updatedMemories);
  };

  const handleDeleteAllCollections = () => {
    updateCollections([]);
    // Preserve all memories and move them to uncategorized
    const updatedMemories = memories.map((m) =>
      m.collectionId ? { ...m, collectionId: undefined } : m
    );
    updateMemories(updatedMemories);
  };

  const handleEmptyJar = () => {
    updateMemories([]);
    setSelectedMemory(null);
  };

  const handleResetDefaults = () => {
    const { memories: defaultMemories, collections: defaultCollections } = resetToDefaults();
    setMemories(defaultMemories);
    setCollections(defaultCollections);
  };

  const handleImportData = (data: Memory[]) => {
    updateMemories(data);
  };

  const handleOpenAddModal = (prompt?: string) => {
    setInitialPromptForAdd(prompt);
    setIsAddModalOpen(true);
  };

  const handleUnfoldRandom = () => {
    if (memories.length === 0) return;
    playChime();
    const randomIndex = Math.floor(Math.random() * memories.length);
    setSelectedMemory(memories[randomIndex]);
  };

  return (
    <div
      className="min-h-screen flex flex-col font-sans paper-texture transition-colors duration-300"
      style={{
        backgroundColor: 'var(--theme-bg-main)',
        color: 'var(--theme-text-primary)',
      }}
    >
      {/* Top Fixed Header */}
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        starCount={memories.length}
        onOpenAddModal={() => handleOpenAddModal()}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1 w-full pt-32 sm:pt-28 xl:pt-24">
        {activeTab === 'my-jar' && (
          <MyJarView
            memories={memories}
            personalization={personalization}
            onSelectMemory={(m) => setSelectedMemory(m)}
            onOpenAddModal={handleOpenAddModal}
            onGoToJournal={() => setActiveTab('memory-journal')}
            onExploreCollections={() => setActiveTab('collections')}
            onUnfoldRandom={handleUnfoldRandom}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onEmptyJar={handleEmptyJar}
          />
        )}

        {activeTab === 'memory-journal' && (
          <JournalView
            memories={memories}
            onSelectMemory={(m) => setSelectedMemory(m)}
            onOpenAddModal={() => handleOpenAddModal()}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activeTab === 'calendar' && (
          <CalendarView
            memories={memories}
            onSelectMemory={(m) => setSelectedMemory(m)}
            onOpenAddModal={() => handleOpenAddModal()}
          />
        )}

        {activeTab === 'surprise-me' && (
          <SurpriseMeView
            memories={memories}
            onSelectMemory={(m) => setSelectedMemory(m)}
            onOpenAddModal={() => handleOpenAddModal()}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activeTab === 'collections' && (
          <CollectionsView
            memories={memories}
            collections={collections}
            onSelectMemory={(m) => setSelectedMemory(m)}
            onOpenAddModal={() => handleOpenAddModal()}
            onCreateCollection={handleCreateCollection}
            onDeleteCollection={handleDeleteCollection}
            onDeleteAllCollections={handleDeleteAllCollections}
          />
        )}

        {activeTab === 'about' && (
          <AboutView
            onGoToJar={() => {
              setActiveTab('my-jar');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAddModal={() => handleOpenAddModal()}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenAbout={() => {
          setActiveTab('about');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onExport={() => setIsSettingsOpen(true)}
      />

      {/* Paper Note Modal (Detailed View of a Star) */}
      <MemoryModal
        memory={selectedMemory}
        onClose={() => setSelectedMemory(null)}
        onGoToJournal={() => {
          setSelectedMemory(null);
          setActiveTab('memory-journal');
        }}
        onToggleFavorite={handleToggleFavorite}
        onDelete={handleDeleteMemory}
      />

      {/* Add / Fold a Star Modal */}
      <AddMemoryModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setInitialPromptForAdd(undefined);
        }}
        onAddMemory={handleAddMemory}
        initialPrompt={initialPromptForAdd}
        totalCurrentStars={memories.length}
        collections={collections}
      />

      {/* Settings / Sanctuary Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        memories={memories}
        collections={collections}
        personalization={personalization}
        onUpdatePersonalization={handleUpdatePersonalization}
        onResetPersonalization={handleResetPersonalization}
        onResetDefaults={handleResetDefaults}
        onImportData={handleImportData}
        onEmptyJar={handleEmptyJar}
        onDeleteAllCollections={handleDeleteAllCollections}
      />
    </div>
  );
}
