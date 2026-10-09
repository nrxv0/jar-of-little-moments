import React, { useState } from 'react';
import { Collection, Memory } from '../../types';
import { INITIAL_COLLECTIONS } from '../../data/constants';
import { OrigamiStar } from '../OrigamiStar';

interface CollectionsViewProps {
  memories: Memory[];
  onSelectMemory: (memory: Memory) => void;
  onOpenAddModal: () => void;
}

export const CollectionsView: React.FC<CollectionsViewProps> = ({
  memories,
  onSelectMemory,
  onOpenAddModal,
}) => {
  const [collections, setCollections] = useState<Collection[]>(INITIAL_COLLECTIONS);
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [newColDesc, setNewColDesc] = useState('');

  const activeCollection = collections.find((c) => c.id === selectedCollectionId);
  const activeMemories = selectedCollectionId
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

    setCollections([...collections, newCol]);
    setIsCreatingNew(false);
    setNewColName('');
    setNewColDesc('');
    setSelectedCollectionId(newCol.id);
  };

  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 pb-24 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-b border-[#ebd6c7] pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fae4d5] text-[#7d5356] text-[12px] font-semibold mb-2">
            <span className="material-symbols-outlined text-[16px]">folder_special</span>
            <span>Scrapbook Envelopes</span>
          </div>
          <h1 className="font-serif text-[32px] sm:text-[38px] font-semibold text-[#241910] leading-tight">
            Curated Collections
          </h1>
          <p className="text-[14px] text-[#444841]">
            Cherished memories gathered into themed albums, like pressed flowers in vintage envelopes.
          </p>
        </div>

        <button
          onClick={() => setIsCreatingNew(true)}
          className="self-start sm:self-center flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ffeadb] text-[#715c1c] hover:bg-[#fae4d5] text-[13px] font-semibold border border-[#ebd6c7] transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">create_new_folder</span>
          <span>New Collection</span>
        </button>
      </div>

      {/* New Collection Modal / Inline drawer */}
      {isCreatingNew && (
        <form
          onSubmit={handleCreateCollection}
          className="bg-[#ffffff] p-6 rounded-2xl border border-[#cab067] shadow-md flex flex-col gap-4 animate-in fade-in"
        >
          <h3 className="font-serif text-[20px] font-semibold text-[#241910]">
            Create a New Scrapbook Album
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-semibold text-[#444841] mb-1">
                Album Name
              </label>
              <input
                type="text"
                required
                value={newColName}
                onChange={(e) => setNewColName(e.target.value)}
                placeholder="e.g. Autumn Strolls & Leaves"
                className="w-full px-3.5 py-2 rounded-xl bg-[#fff8f5] border border-[#ebd6c7] text-[#241910] text-[14px] focus:outline-none focus:border-[#55624f]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#444841] mb-1">
                Description (Optional)
              </label>
              <input
                type="text"
                value={newColDesc}
                onChange={(e) => setNewColDesc(e.target.value)}
                placeholder="e.g. Crisp air, fallen maple leaves, and warm wool."
                className="w-full px-3.5 py-2 rounded-xl bg-[#fff8f5] border border-[#ebd6c7] text-[#241910] text-[14px] focus:outline-none focus:border-[#55624f]"
              />
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsCreatingNew(false)}
              className="px-4 py-2 rounded-full bg-[#fff8f5] text-[#444841] text-[13px] font-semibold hover:bg-[#fae4d5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#55624f] text-[#ffffff] text-[13px] font-semibold hover:bg-[#3e4a38]"
            >
              Create Album
            </button>
          </div>
        </form>
      )}

      {/* If looking inside a specific collection */}
      {selectedCollectionId && activeCollection ? (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between bg-[#ffffff] p-6 rounded-2xl border border-[#ebd6c7] shadow-xs">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedCollectionId(null)}
                className="w-9 h-9 rounded-full bg-[#fff1e8] hover:bg-[#fae4d5] flex items-center justify-center text-[#241910] transition-colors"
                title="Back to all albums"
              >
                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              </button>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#715c1c] font-semibold">
                  Album Collection
                </span>
                <h2 className="font-serif text-[24px] font-semibold text-[#241910]">
                  {activeCollection.name}
                </h2>
                <p className="text-[13px] text-[#444841]">{activeCollection.description}</p>
              </div>
            </div>

            <button
              onClick={onOpenAddModal}
              className="px-4 py-2 rounded-full bg-[#a9b7a0] text-[#3c4836] hover:bg-[#55624f] hover:text-[#ffffff] text-[13px] font-semibold"
            >
              + Add to this Album
            </button>
          </div>

          {activeMemories.length === 0 ? (
            <div className="bg-[#ffffff] p-12 text-center rounded-2xl border border-[#ebd6c7]">
              <OrigamiStar size={44} colorId="cream" rotation={10} />
              <p className="font-serif text-[18px] text-[#241910] mt-3 mb-1">
                This album is waiting for its first folded memory.
              </p>
              <button
                onClick={onOpenAddModal}
                className="mt-3 px-5 py-2 rounded-full bg-[#55624f] text-[#ffffff] text-[13px] font-semibold"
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
                  className="group relative bg-[#ffffff] p-4 pt-6 rounded-2xl border border-[#ebd6c7] shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#fdc7c9]/90 rounded-xs shadow-xs pointer-events-none washi-tape"></div>
                  {m.imageUrl && (
                    <div className="w-full h-44 rounded-xl overflow-hidden bg-[#ffeadb] mb-3 border border-[#ebd6c7]">
                      <img
                        src={m.imageUrl}
                        alt={m.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div>
                    <span className="text-[11px] text-[#444841] font-medium">{m.formattedDate}</span>
                    <h3 className="font-serif text-[18px] font-semibold text-[#241910] mt-1 mb-1">
                      {m.title}
                    </h3>
                    <p className="font-serif italic text-[14px] text-[#444841] line-clamp-3">
                      “{m.body}”
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-[#ebd6c7]/60 flex items-center justify-between text-[12px] text-[#55624f] font-semibold">
                    <span className="flex items-center gap-1">
                      <OrigamiStar colorId={m.starColor} size={18} rotation={12} />
                      <span>Star #{m.starNumber}</span>
                    </span>
                    <span>Read Note →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Albums Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((col) => {
            const count = memories.filter((m) => m.collectionId === col.id).length;
            return (
              <div
                key={col.id}
                onClick={() => setSelectedCollectionId(col.id)}
                className="group relative bg-[#ffffff] rounded-2xl overflow-hidden border border-[#ebd6c7] shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
              >
                {/* Cover Image banner */}
                <div className="relative w-full h-44 overflow-hidden bg-[#ffeadb]">
                  <img
                    src={col.coverImage}
                    alt={col.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Washi tape badge */}
                  <div className="absolute top-3 left-3 bg-[#ffffff]/90 backdrop-blur-xs px-3 py-1 rounded-full text-[11px] font-semibold text-[#241910] shadow-xs flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[15px] text-[#715c1c]">
                      {col.icon}
                    </span>
                    <span>{count} {count === 1 ? 'Memory' : 'Memories'}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-serif text-[20px] font-semibold text-[#241910] group-hover:text-[#55624f] transition-colors">
                      {col.name}
                    </h3>
                    <p className="text-[13px] text-[#444841] mt-1 leading-relaxed">
                      {col.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-[#ebd6c7]/50 flex items-center justify-between text-[12px] font-semibold text-[#7d5356]">
                    <span>Open Album Envelope</span>
                    <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
