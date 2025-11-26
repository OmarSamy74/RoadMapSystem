import React from 'react';
import { Task, PRIORITY_ORDER, STATUS_ORDER } from '../types';
import { STATUS_STYLES, PRIORITY_STYLES } from '../constants';

interface TaskRowProps {
  task: Task;
  index: number;
  onUpdate: (id: number, field: keyof Task, value: any) => void;
  onDelete: (id: number) => void;
}

const TaskRow: React.FC<TaskRowProps> = ({ task, index, onUpdate, onDelete }) => {
  
  const cyclePriority = () => {
    const currentIndex = PRIORITY_ORDER.indexOf(task.priority);
    const nextPriority = PRIORITY_ORDER[(currentIndex + 1) % PRIORITY_ORDER.length];
    onUpdate(task.id, 'priority', nextPriority);
  };

  const cycleStatus = () => {
    const currentIndex = STATUS_ORDER.indexOf(task.status);
    const nextStatus = STATUS_ORDER[(currentIndex + 1) % STATUS_ORDER.length];
    onUpdate(task.id, 'status', nextStatus);
  };

  return (
    <div className="grid grid-cols-[50px_4.5fr_1fr_1fr_1.5fr_3fr_50px] gap-px bg-gray-200 animate-[fadeIn_0.3s_ease-out]">
      {/* Index */}
      <div className="bg-white p-2 flex items-center justify-center text-gray-500 font-mono text-xs">
        {index + 1}
      </div>

      {/* Task Name */}
      <div className="bg-white p-2 flex items-center group focus-within:bg-blue-50 focus-within:shadow-[inset_0_0_0_2px_#3b82f6] transition-colors">
        <input 
          type="text" 
          value={task.task}
          onChange={(e) => onUpdate(task.id, 'task', e.target.value)}
          className="w-full bg-transparent outline-none font-medium text-gray-800"
          dir="auto"
        />
      </div>

      {/* Priority */}
      <div className="bg-white p-2 flex items-center justify-center">
        <button 
          onClick={cyclePriority}
          className={`badge ${PRIORITY_STYLES[task.priority] || 'bg-gray-200'} text-xs px-2 py-1 rounded font-bold hover:scale-105 transition-transform select-none w-full`}
        >
          {task.priority}
        </button>
      </div>

      {/* Status */}
      <div className="bg-white p-2 flex items-center justify-center">
        <button 
          onClick={cycleStatus}
          className={`badge ${STATUS_STYLES[task.status] || 'bg-gray-200'} text-xs px-2 py-1 rounded hover:scale-105 transition-transform select-none w-full`}
        >
          {task.status}
        </button>
      </div>

      {/* Owner */}
      <div className="bg-white p-2 flex items-center justify-center group focus-within:bg-blue-50 focus-within:shadow-[inset_0_0_0_2px_#3b82f6]">
        <input 
          type="text" 
          value={task.owner}
          onChange={(e) => onUpdate(task.id, 'owner', e.target.value)}
          className="w-full bg-transparent outline-none text-sm text-center"
        />
      </div>

      {/* Notes */}
      <div className="bg-white p-2 flex items-center group focus-within:bg-blue-50 focus-within:shadow-[inset_0_0_0_2px_#3b82f6]">
        <input
          type="text"
          value={task.notes}
          onChange={(e) => onUpdate(task.id, 'notes', e.target.value)}
          className="w-full bg-transparent outline-none text-sm text-gray-600"
          dir="auto"
        />
      </div>

      {/* Delete Action */}
      <div className="bg-white p-2 flex items-center justify-center">
        <button 
          onClick={() => onDelete(task.id)}
          className="text-red-400 hover:text-red-600 transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  );
};

export default TaskRow;