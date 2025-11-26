import React from 'react';
import { Task } from '../types';
import TaskRow from './TaskRow';

interface TaskGridProps {
  tasks: Task[];
  onUpdateTask: (id: number, field: keyof Task, value: any) => void;
  onDeleteTask: (id: number) => void;
  onAddTask: () => void;
  onReset: () => void;
}

const TaskGrid: React.FC<TaskGridProps> = ({ tasks, onUpdateTask, onDeleteTask, onAddTask, onReset }) => {
  return (
    <div className="max-w-7xl mx-auto bg-white shadow-sm rounded-lg overflow-hidden border border-gray-200">
      
      {/* Toolbar */}
      <div className="bg-gray-100 p-3 border-b border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex gap-2 items-center w-full md:w-auto justify-center md:justify-start">
          <div className="h-3 w-3 rounded-full bg-red-400 animate-pulse"></div>
          <div className="h-3 w-3 rounded-full bg-yellow-400 animate-pulse delay-75"></div>
          <div className="h-3 w-3 rounded-full bg-green-400 animate-pulse delay-150"></div>
          <span className="text-xs text-gray-500 mr-2 font-mono" dir="ltr">Live_Data.csv</span>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto justify-center md:justify-end">
          <button 
            onClick={onAddTask} 
            className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs px-4 py-2 rounded flex items-center gap-2 transition shadow-sm"
          >
            <i className="fas fa-plus"></i> إضافة مهمة
          </button>
          <button 
            onClick={onReset} 
            className="bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-gray-600 text-xs px-4 py-2 rounded transition shadow-sm flex items-center gap-2"
          >
            <i className="fas fa-undo"></i> استعادة الافتراضي
          </button>
        </div>
      </div>

      {/* Scrollable Table Area */}
      <div className="overflow-x-auto">
        <div className="min-w-[1000px] border-t border-gray-200">
          
          {/* Header Row */}
          <div className="grid grid-cols-[50px_4.5fr_1fr_1fr_1.5fr_3fr_50px] gap-px bg-gray-200 border-b border-gray-300">
            <div className="bg-gray-50 font-bold text-gray-600 p-2.5 flex items-center justify-center text-sm">#</div>
            <div className="bg-gray-50 font-bold text-gray-600 p-2.5 flex items-center justify-start px-3 text-sm">Task Name (المهمة)</div>
            {/* Category removed */}
            <div className="bg-gray-50 font-bold text-gray-600 p-2.5 flex items-center justify-center text-sm">Priority</div>
            <div className="bg-gray-50 font-bold text-gray-600 p-2.5 flex items-center justify-center text-sm">Status</div>
            <div className="bg-gray-50 font-bold text-gray-600 p-2.5 flex items-center justify-center text-sm">Owner</div>
            <div className="bg-gray-50 font-bold text-gray-600 p-2.5 flex items-center justify-start px-3 text-sm">Notes</div>
            <div className="bg-gray-50 font-bold text-gray-600 p-2.5 flex items-center justify-center text-sm"><i className="fas fa-trash"></i></div>
          </div>

          {/* Data Rows */}
          <div className="bg-gray-200 gap-px grid">
            {tasks.map((task, index) => (
              <TaskRow 
                key={task.id} 
                task={task} 
                index={index} 
                onUpdate={onUpdateTask}
                onDelete={onDeleteTask}
              />
            ))}
            
            {tasks.length === 0 && (
              <div className="bg-white p-8 text-center text-gray-400 col-span-full">
                لا توجد مهام حالياً. اضغط على "إضافة مهمة" للبدء.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskGrid;