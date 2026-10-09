import { useState, useEffect } from 'react';
import { ActiveTab, Memory } from './types';
import {
  getStoredMemories,
  saveStoredMemories,
  resetToDefaults,
} from './utils/storage';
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
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [initialPromptForAdd, setInitialPromptForAdd] = useState<string | undefined>(undefined);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Save memories to storage whenever updated
  const updateMemories = (newMemories: Memory[]) => {
    setMemories(newMemories);
    saveStoredMemories(newMemories);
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

  const handleResetDefaults = () => {
    const { memories: defaultMemories } = resetToDefaults();
    setMemories(defaultMemories);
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
    <div className="min-h-screen bg-[#fff8f5] text-[#241910] flex flex-col font-sans selection:bg-[#fdc7c9] selection:text-[#301215] paper-texture">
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
      <main className="flex-1 w-full pt-28 sm:pt-28 xl:pt-24">
        {activeTab === 'my-jar' && (
          <MyJarView
            memories={memories}
            onSelectMemory={(m) => setSelectedMemory(m)}
            onOpenAddModal={handleOpenAddModal}
            onGoToJournal={() => setActiveTab('memory-journal')}
            onExploreCollections={() => setActiveTab('collections')}
            onUnfoldRandom={handleUnfoldRandom}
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
            onSelectMemory={(m) => setSelectedMemory(m)}
            onOpenAddModal={() => handleOpenAddModal()}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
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
      />

      {/* Settings / Sanctuary Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        memories={memories}
        onResetDefaults={handleResetDefaults}
        onImportData={handleImportData}
      />
    </div>
  );
}
