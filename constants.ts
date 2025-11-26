import { Task } from './types';

export const DEFAULT_TASKS: Task[] = [
  { 
    id: 1, 
    task: "ضبط وظائف الـ PDF", 
    priority: "High", 
    status: "In Progress", 
    owner: "Omar Samy", 
    notes: "تم دمج الـ AI والصوت، متبقي الـ PDF." 
  },
  { 
    id: 2, 
    task: "تطوير نظام التاجينج (Tagging System)", 
    priority: "High", 
    status: "Pending", 
    owner: "-", 
    notes: "تظبيط النظام بالكامل." 
  },
  { 
    id: 3, 
    task: "تظبيط مولد التقارير (Report Generator)", 
    priority: "High", 
    status: "Pending", 
    owner: "-", 
    notes: "" 
  },
  { 
    id: 4, 
    task: "تمكين الـ AI من قراءة ملفات CSV", 
    priority: "Medium", 
    status: "Planned", 
    owner: "-", 
    notes: "محاولة قراءة الملفات وتحليلها." 
  },
  { 
    id: 5, 
    task: "تجربة النظام والايكو سيستم كامل", 
    priority: "High", 
    status: "Pending", 
    owner: "-", 
    notes: "اختبار شامل بعد الانتهاء." 
  }
];

export const STATUS_STYLES: Record<string, string> = {
  "Pending": "bg-gray-100 text-gray-800",
  "In Progress": "bg-yellow-100 text-yellow-800",
  "Planned": "bg-blue-50 text-blue-600",
  "Completed": "bg-green-100 text-green-800"
};

export const PRIORITY_STYLES: Record<string, string> = {
  "Low": "bg-green-100 text-green-800",
  "Medium": "bg-yellow-100 text-yellow-800",
  "High": "bg-red-100 text-red-800"
};