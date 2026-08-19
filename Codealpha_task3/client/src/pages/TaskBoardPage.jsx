import React from 'react';
import { KanbanBoard } from '../components/kanban/KanbanBoard';

export const TaskBoardPage = ({ onOpenCreateTask, onOpenAIGenerator }) => {
  return (
    <div className="h-full">
      <KanbanBoard onOpenCreateTask={onOpenCreateTask} onOpenAIGenerator={onOpenAIGenerator} />
    </div>
  );
};
