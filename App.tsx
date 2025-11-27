import React, { useState, useEffect, useMemo } from 'react';
import { MOCK_STUDENTS, STORAGE_KEY } from './constants';
import { AttendanceRecord, Student, AttendanceStatus } from './types';
import AttendanceList from './components/AttendanceList';
import StudentModal from './components/StudentModal';
import HistoryView from './components/HistoryView';
import { Calendar, Users, BarChart3 } from 'lucide-react';

const App: React.FC = () => {
  const [currentDate] = useState(new Date().toISOString().split('T')[0]);
  const [activeTab, setActiveTab] = useState<'today' | 'history'>('today');
  
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Load from local storage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setRecords(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse storage", e);
      }
    }
  }, []);

  // Save to local storage whenever records change
  useEffect(() => {
    if (records.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    }
  }, [records]);

  const handleSaveRecord = (newRecord: AttendanceRecord) => {
    setRecords(prev => {
      // Remove existing record for this student on this day if exists
      const filtered = prev.filter(r => !(r.studentId === newRecord.studentId && r.date === newRecord.date));
      return [...filtered, newRecord];
    });
  };

  const todaysRecords = useMemo(() => 
    records.filter(r => r.date === currentDate), 
  [records, currentDate]);

  const stats = useMemo(() => {
    const present = todaysRecords.filter(r => r.status === AttendanceStatus.PRESENT).length;
    const exited = todaysRecords.filter(r => r.status === AttendanceStatus.EXITED).length;
    const absent = todaysRecords.filter(r => r.status === AttendanceStatus.ABSENT).length;
    return { present, exited, absent, total: MOCK_STUDENTS.length };
  }, [todaysRecords]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-10">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 text-white p-2 rounded-lg">
                <Users className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">Registro Bimbi Smart</h1>
            </div>
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('today')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  activeTab === 'today' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Oggi
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  activeTab === 'history' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Storico
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'today' && (
          <div className="space-y-6">
            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500 font-medium">Totale Alunni</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl shadow-sm border border-green-100">
                <p className="text-sm text-green-600 font-medium">Presenti Ora</p>
                <p className="text-2xl font-bold text-green-700">{stats.present}</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl shadow-sm border border-blue-100">
                <p className="text-sm text-blue-600 font-medium">Usciti</p>
                <p className="text-2xl font-bold text-blue-700">{stats.exited}</p>
              </div>
              <div className="bg-red-50 p-4 rounded-xl shadow-sm border border-red-100">
                <p className="text-sm text-red-600 font-medium">Assenti</p>
                <p className="text-2xl font-bold text-red-700">{stats.absent}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gray-500" />
                Registro del {new Date().toLocaleDateString('it-IT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </h2>
            </div>

            <AttendanceList 
              students={MOCK_STUDENTS}
              records={todaysRecords}
              onSelectStudent={setSelectedStudent}
            />
          </div>
        )}

        {activeTab === 'history' && (
           <div className="space-y-6">
             <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-gray-500" />
                Storico Presenze
              </h2>
            </div>
             <HistoryView records={records} students={MOCK_STUDENTS} />
           </div>
        )}

      </main>

      {/* Modal */}
      {selectedStudent && (
        <StudentModal
          student={selectedStudent}
          dateStr={currentDate}
          record={todaysRecords.find(r => r.studentId === selectedStudent.id)}
          onClose={() => setSelectedStudent(null)}
          onSave={handleSaveRecord}
        />
      )}
    </div>
  );
};

export default App;