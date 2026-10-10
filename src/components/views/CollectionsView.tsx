import React, { useState } from 'react';
import { Collection, Memory } from '../../types';
import { OrigamiStar } from '../OrigamiStar';
import {
  FolderHeart,
  FolderPlus,
  FolderX,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Inbox,
} from 'lucide-react';

interface CollectionsViewProps {
  memories: Memory[];
  collections: Collection[];
  onSelectMemory: (memory: Memory) => void;
  onOpenAddModal: () => void;
  onCreateCollection: (collection: Collection) => void;
  onDeleteCollection: (collectionId: string) => void;
  onDeleteAllCollections: () => void;
}

export const CollectionsView: React.FC<CollectionsViewProps> = ({
  memories,
  collections,
  onSelectMemory,
  onOpenAddModal,
  onCreateCollection,
  onDeleteCollection,
  onDeleteAllCollections,
}) => {
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [newColDesc, setNewColDesc] = useState('');

  const uncategorizedMemories = memories.filter(
    (m) => !m.collectionId || !collections.some((c) => c.id === m.collectionId)
  );

  const isUncategorizedActive = selectedCollectionId === 'uncategorized';
  const activeCollection = collections.find((c) => c.id === selectedCollectionId);
  const activeMemories = isUncategorizedActive
    ? uncategorizedMemories
    : selectedCollectionId
    ? memories.filter((m) => m.collectionId === selectedCollectionId)
    : [];

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;

    const newCol: Collection = {
      id: `col-${Date.now()}`,
      name: newColName.trim(),
      description: newColDesc.trim() || 'A sweet assortment of folded moments.',
      coverImage:
        'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
      icon: 'auto_awesome',
      accentColor: '#fdc7c9',
    };

    onCreateCollection(newCol);
    setIsCreatingNew(false);
    setNewColName('');
    setNewColDesc('');
    setSelectedCollectionId(newCol.id);
  };

  const handleDeleteSingle = (col: Collection) => {
    if (
      window.confirm(
        `Are you sure you want to delete the "${col.name}" collection?\n\nAll memories inside will be preserved as uncategorized.`
      )
    ) {
      if (selectedCollectionId === col.id) {
        setSelectedCollectionId(null);
      }
      onDeleteCollection(col.id);
    }
  };

  const handleDeleteAll = () => {
    if (
      window.confirm(
        'Are you sure you want to delete all collections?\n\nAll of your saved memories will be preserved as uncategorized.'
      )
    ) {
      setSelectedCollectionId(null);
      onDeleteAllCollections();
    }
  };

  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 pb-24 flex flex-col gap-8">
      {/* Header */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-b pb-6 transition-colors"
        style={{ borderColor: 'var(--theme-border-subtle)' }}
      >
        <div>
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold mb-2"
            style={{
              backgroundColor: 'var(--theme-accent-badge-bg)',
              color: 'var(--theme-accent-badge-text)',
            }}
          >
            <FolderHeart className="w-4 h-4" />
            <span>Scrapbook Envelopes</span>
          </div>
          <h1
            className="font-serif text-[32px] sm:text-[38px] font-semibold leading-tight transition-colors duration-300"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Curated Collections
          </h1>
          <p
            className="text-[14px] transition-colors duration-300"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Cherished memories gathered into themed albums, like pressed flowers in vintage envelopes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
          {collections.length > 0 && (
            <button
              onClick={handleDeleteAll}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[13px] font-semibold border transition-all"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                color: 'var(--theme-text-muted)',
                borderColor: 'var(--theme-border-subtle)',
              }}
              title="Delete all collections while keeping memories intact"
            >
              <FolderX className="w-4 h-4" />
              <span>Delete All Collections</span>
            </button>
          )}

          <button
            onClick={() => setIsCreatingNew(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold border transition-all"
            style={{
              backgroundColor: 'var(--theme-primary-container)',
              color: 'var(--theme-primary-container-text)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <FolderPlus className="w-4 h-4" />
            <span>New Collection</span>
          </button>
        </div>
      </div>

      {/* New Collection Modal / Inline drawer */}
      {isCreatingNew && (
        <form
          onSubmit={handleCreateCollection}
          className="p-6 rounded-2xl border shadow-md flex flex-col gap-4 animate-in fade-in transition-colors duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-strong)',
          }}
        >
          <h3
            className="font-serif text-[20px] font-semibold"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Create a New Scrapbook Album
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                className="block text-[12px] font-semibold mb-1"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Album Name
              </label>
              <input
                type="text"
                required
                value={newColName}
                onChange={(e) => setNewColName(e.target.value)}
                placeholder="e.g. Autumn Strolls & Leaves"
                className="w-full px-3.5 py-2 rounded-xl text-[14px] focus:outline-none border transition-colors"
                style={{
                  backgroundColor: 'var(--theme-bg-input)',
                  borderColor: 'var(--theme-border-input)',
                  color: 'var(--theme-text-primary)',
                }}
              />
            </div>
            <div>
              <label
                className="block text-[12px] font-semibold mb-1"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Description (Optional)
              </label>
              <input
                type="text"
                value={newColDesc}
                onChange={(e) => setNewColDesc(e.target.value)}
                placeholder="e.g. Crisp air, fallen maple leaves, and warm wool."
                className="w-full px-3.5 py-2 rounded-xl text-[14px] focus:outline-none border transition-colors"
                style={{
                  backgroundColor: 'var(--theme-bg-input)',
                  borderColor: 'var(--theme-border-input)',
                  color: 'var(--theme-text-primary)',
                }}
              />
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsCreatingNew(false)}
              className="px-4 py-2 rounded-full text-[13px] font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                color: 'var(--theme-text-secondary)',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full text-[13px] font-semibold shadow-xs"
              style={{
                backgroundColor: 'var(--theme-primary-bg)',
                color: 'var(--theme-primary-text)',
              }}
            >
              Create Album
            </button>
          </div>
        </form>
      )}

      {/* If looking inside a specific collection or uncategorized */}
      {selectedCollectionId && (activeCollection || isUncategorizedActive) ? (
        <div className="flex flex-col gap-6">
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl border shadow-xs transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedCollectionId(null)}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0"
                style={{
                  backgroundColor: 'var(--theme-bg-secondary)',
                  color: 'var(--theme-text-primary)',
                }}
                title="Back to all albums"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <span
                  className="text-[11px] uppercase tracking-wider font-semibold"
                  style={{ color: 'var(--theme-accent-warm)' }}
                >
                  {isUncategorizedActive ? 'Preserved Moments' : 'Album Collection'}
                </span>
                <h2
                  className="font-serif text-[24px] font-semibold"
                  style={{ color: 'var(--theme-text-primary)' }}
                >
                  {isUncategorizedActive ? 'Uncategorized Moments' : activeCollection?.name}
                </h2>
                <p
                  className="text-[13px]"
                  style={{ color: 'var(--theme-text-secondary)' }}
                >
                  {isUncategorizedActive
                    ? 'Memories safely kept outside of themed scrapbooks.'
                    : activeCollection?.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center">
              {!isUncategorizedActive && activeCollection && (
                <button
                  onClick={() => handleDeleteSingle(activeCollection)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-semibold border transition-colors"
                  style={{
                    backgroundColor: 'var(--theme-bg-secondary)',
                    color: 'var(--theme-text-muted)',
                    borderColor: 'var(--theme-border-subtle)',
                  }}
                  title="Delete this collection and keep memories"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete Collection</span>
                </button>
              )}
              <button
                onClick={onOpenAddModal}
                className="px-4 py-2 rounded-full text-[13px] font-semibold"
                style={{
                  backgroundColor: 'var(--theme-primary-bg)',
                  color: 'var(--theme-primary-text)',
                }}
              >
                + Add a Memory
              </button>
            </div>
          </div>

          {activeMemories.length === 0 ? (
            <div
              className="p-12 text-center rounded-2xl border transition-colors duration-300"
              style={{
                backgroundColor: 'var(--theme-bg-card)',
                borderColor: 'var(--theme-border-subtle)',
              }}
            >
              <OrigamiStar size={44} colorId="cream" rotation={10} />
              <p
                className="font-serif text-[18px] mt-3 mb-1"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                This album is waiting for its first folded memory.
              </p>
              <button
                onClick={onOpenAddModal}
                className="mt-3 px-5 py-2 rounded-full text-[13px] font-semibold"
                style={{
                  backgroundColor: 'var(--theme-primary-bg)',
                  color: 'var(--theme-primary-text)',
                }}
              >
                Fold a Memory Now
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeMemories.map((m) => (
                <div
                  key={m.id}
                  onClick={() => onSelectMemory(m)}
                  className="group relative p-4 pt-6 rounded-2xl border shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
                  style={{
                    backgroundColor: 'var(--theme-bg-card)',
                    borderColor: 'var(--theme-border-subtle)',
                  }}
                >
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-xs shadow-xs pointer-events-none washi-tape border"
                    style={{
                      backgroundColor: 'var(--theme-washi-bg)',
                      borderColor: 'var(--theme-washi-border)',
                    }}
                  />
                  {m.imageUrl && (
                    <div
                      className="w-full h-44 rounded-xl overflow-hidden mb-3 border"
                      style={{
                        backgroundColor: 'var(--theme-bg-card-elevated)',
                        borderColor: 'var(--theme-border-subtle)',
                      }}
                    >
                      <img
                        src={m.imageUrl}
                        alt={m.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div>
                    <span
                      className="text-[11px] font-medium"
                      style={{ color: 'var(--theme-text-secondary)' }}
                    >
                      {m.formattedDate}
                    </span>
                    <h3
                      className="font-serif text-[18px] font-semibold mt-1 mb-1"
                      style={{ color: 'var(--theme-text-primary)' }}
                    >
                      {m.title}
                    </h3>
                    <p
                      className="font-serif italic text-[14px] line-clamp-3"
                      style={{ color: 'var(--theme-text-secondary)' }}
                    >
                      “{m.body}”
                    </p>
                  </div>
                  <div
                    className="pt-3 mt-3 border-t flex items-center justify-between text-[12px] font-semibold"
                    style={{
                      borderColor: 'var(--theme-border-subtle)',
                      color: 'var(--theme-primary-bg)',
                    }}
                  >
                    <span className="flex items-center gap-1">
                      <OrigamiStar colorId={m.starColor} size={18} rotation={12} />
                      <span style={{ color: 'var(--theme-text-secondary)' }}>Star #{m.starNumber}</span>
                    </span>
                    <span className="hover:underline">Read Note →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Albums Grid */
        <div className="flex flex-col gap-6">
          {collections.length === 0 ? (
            <div
              className="p-12 text-center rounded-2xl border flex flex-col items-center transition-colors duration-300"
              style={{
                backgroundColor: 'var(--theme-bg-card)',
                borderColor: 'var(--theme-border-subtle)',
              }}
            >
              <FolderHeart className="w-12 h-12 mb-3" style={{ color: 'var(--theme-accent-warm)' }} />
              <h2
                className="font-serif text-[22px] font-semibold mb-1"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                No Collections Created Yet
              </h2>
              <p
                className="text-[14px] max-w-md mb-5 leading-relaxed"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                You can gather your folded moments into themed scrapbooks anytime, or keep them nestled together in your jar.
              </p>
              <button
                onClick={() => setIsCreatingNew(true)}
                className="px-6 py-2.5 rounded-full text-[13px] font-semibold shadow-xs"
                style={{
                  backgroundColor: 'var(--theme-primary-bg)',
                  color: 'var(--theme-primary-text)',
                }}
              >
                Create First Collection
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {collections.map((col) => {
                const count = memories.filter((m) => m.collectionId === col.id).length;
                return (
                  <div
                    key={col.id}
                    onClick={() => setSelectedCollectionId(col.id)}
                    className="group relative rounded-2xl overflow-hidden border shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
                    style={{
                      backgroundColor: 'var(--theme-bg-card)',
                      borderColor: 'var(--theme-border-subtle)',
                    }}
                  >
                    {/* Cover Image banner */}
                    <div
                      className="relative w-full h-44 overflow-hidden"
                      style={{ backgroundColor: 'var(--theme-bg-card-elevated)' }}
                    >
                      <img
                        src={col.coverImage}
                        alt={col.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      {/* Washi tape badge */}
                      <div
                        className="absolute top-3 left-3 backdrop-blur-xs px-3 py-1 rounded-full text-[11px] font-semibold shadow-xs flex items-center gap-1.5 border"
                        style={{
                          backgroundColor: 'var(--theme-bg-card)',
                          color: 'var(--theme-text-primary)',
                          borderColor: 'var(--theme-border-subtle)',
                        }}
                      >
                        <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent-warm)' }} />
                        <span>
                          {count} {count === 1 ? 'Memory' : 'Memories'}
                        </span>
                      </div>

                      {/* Delete individual collection button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteSingle(col);
                        }}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-xs flex items-center justify-center shadow-xs transition-colors z-10 border"
                        style={{
                          backgroundColor: 'var(--theme-bg-card)',
                          color: 'var(--theme-text-muted)',
                          borderColor: 'var(--theme-border-subtle)',
                        }}
                        title={`Delete ${col.name} collection`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Details */}
                    <div className="p-5 flex flex-col justify-between flex-1">
                      <div>
                        <h3
                          className="font-serif text-[20px] font-semibold transition-colors"
                          style={{ color: 'var(--theme-text-primary)' }}
                        >
                          {col.name}
                        </h3>
                        <p
                          className="text-[13px] mt-1 leading-relaxed"
                          style={{ color: 'var(--theme-text-secondary)' }}
                        >
                          {col.description}
                        </p>
                      </div>

                      <div
                        className="pt-4 mt-3 border-t flex items-center justify-between text-[12px] font-semibold"
                        style={{
                          borderColor: 'var(--theme-border-subtle)',
                          color: 'var(--theme-accent-warm)',
                        }}
                      >
                        <span>Open Album Envelope</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Uncategorized Memories Card if any exist */}
          {uncategorizedMemories.length > 0 && (
            <div
              onClick={() => setSelectedCollectionId('uncategorized')}
              className="border p-5 rounded-2xl flex items-center justify-between transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                borderColor: 'var(--theme-border-subtle)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: 'var(--theme-bg-card-elevated)',
                    color: 'var(--theme-accent-warm)',
                  }}
                >
                  <Inbox className="w-5 h-5" />
                </div>
                <div>
                  <h4
                    className="font-serif text-[17px] font-semibold"
                    style={{ color: 'var(--theme-text-primary)' }}
                  >
                    Uncategorized Memories
                  </h4>
                  <p
                    className="text-[13px]"
                    style={{ color: 'var(--theme-text-secondary)' }}
                  >
                    {uncategorizedMemories.length}{' '}
                    {uncategorizedMemories.length === 1 ? 'memory is' : 'memories are'} preserved outside
                    of albums.
                  </p>
                </div>
              </div>
              <span
                className="text-[12px] font-semibold flex items-center gap-1"
                style={{ color: 'var(--theme-accent-warm)' }}
              >
                View Uncategorized →
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
