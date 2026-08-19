import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/common/Sidebar';
import { Navbar } from '../components/common/Navbar';
import { AuroraBg } from '../components/common/AuroraBg';
import { CommandPalette } from '../components/common/CommandPalette';
import { AITaskGeneratorModal } from '../components/ai/AITaskGeneratorModal';
import { CreateProjectModal } from '../components/projects/CreateProjectModal';
import { CreateTaskModal } from '../components/kanban/CreateTaskModal';

export const DashboardLayout = () => {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isAIGeneratorOpen, setIsAIGeneratorOpen] = useState(false);
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      <AuroraBg />

      {/* Collapsible Sidebar */}
      <Sidebar
        onOpenCreateProject={() => setIsCreateProjectOpen(true)}
        onOpenAIGenerator={() => setIsAIGeneratorOpen(true)}
      />

      {/* Main View Workspace Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
        <Navbar
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onOpenAIGenerator={() => setIsAIGeneratorOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet context={{
            onOpenCreateTask: () => setIsCreateTaskOpen(true),
            onOpenAIGenerator: () => setIsAIGeneratorOpen(true)
          }} />
        </main>
      </div>

      {/* Global Modals */}
      <CommandPalette isOpen={isCommandPaletteOpen} onClose={setIsCommandPaletteOpen} />
      <AITaskGeneratorModal isOpen={isAIGeneratorOpen} onClose={() => setIsAIGeneratorOpen(false)} />
      <CreateProjectModal isOpen={isCreateProjectOpen} onClose={() => setIsCreateProjectOpen(false)} />
      <CreateTaskModal isOpen={isCreateTaskOpen} onClose={() => setIsCreateTaskOpen(false)} />
    </div>
  );
};
