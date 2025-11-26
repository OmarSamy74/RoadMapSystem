import React, { useState, useEffect } from 'react';
import { Task } from './types';
import { DEFAULT_TASKS } from './constants';
import Header from './components/Header';
import TaskGrid from './components/TaskGrid';
import UserManual from './components/UserManual';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'manual'>('home');

  // Initialize Data
  useEffect(() => {
    const saved = localStorage.getItem('pata_project_tasks');
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse tasks", e);
        setTasks(DEFAULT_TASKS);
      }
    } else {
      setTasks(DEFAULT_TASKS);
    }
    setIsLoaded(true);
  }, []);

  // Save Data whenever tasks change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('pata_project_tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const handleUpdateTask = (id: number, field: keyof Task, value: any) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, [field]: value } : t
    ));
  };

  const handleAddTask = () => {
    const newTask: Task = {
      id: Date.now(),
      task: "مهمة جديدة...",
      priority: "Medium",
      status: "Pending",
      owner: "-",
      notes: ""
    };
    setTasks(prev => [...prev, newTask]);
    
    // Smooth scroll to bottom after render
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 100);
  };

  const handleDeleteTask = (id: number) => {
    if (window.confirm('هل تريد حذف هذه المهمة؟')) {
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleResetData = () => {
    if (window.confirm('هل أنت متأكد من استعادة البيانات الافتراضية؟ ستفقد التعديلات الحالية.')) {
      setTasks(DEFAULT_TASKS);
    }
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen p-4 md:p-8 pb-20">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      {currentPage === 'home' ? (
        <>
          <TaskGrid 
            tasks={tasks}
            onUpdateTask={handleUpdateTask}
            onAddTask={handleAddTask}
            onDeleteTask={handleDeleteTask}
            onReset={handleResetData}
          />
          {currentPage === 'home' && (
            <div className="text-center mt-6 text-gray-400 text-sm">
              Changes are saved automatically
            </div>
          )}
        </>
      ) : (
        <UserManual />
      )}
      <div className="max-w-7xl mx-auto text-center mt-8 pt-6 border-t border-gray-200">
        <p className="text-gray-500 text-sm">
          &copy; 2025 Sam System | جميع الحقوق محفوظة
        </p>
        <p className="text-gray-400 text-xs mt-2">
          Developed & Administered by <span className="font-semibold text-red-600">Omar Mohammed Samy</span>
        </p>
      </div>
    </div>
  );
};

export default App;