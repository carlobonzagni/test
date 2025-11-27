import React, { useState, useEffect } from 'react';
import { Student, AttendanceRecord, AttendanceStatus } from '../types';
import SignaturePad from './SignaturePad';
import { X, Clock, CheckCircle, AlertTriangle, Sparkles } from 'lucide-react';
import { generateDailyReport } from '../services/geminiService';

interface StudentModalProps {
  student: Student;
  record?: AttendanceRecord;
  dateStr: string;
  onClose: () => void;
  onSave: (record: AttendanceRecord) => void;
}

const StudentModal: React.FC<StudentModalProps> = ({ student, record, dateStr, onClose, onSave }) => {
  const [status, setStatus] = useState<AttendanceStatus>(record?.status || AttendanceStatus.NOT_SET);
  const [entryTime, setEntryTime] = useState(record?.entryTime || '');
  const [exitTime, setExitTime] = useState(record?.exitTime || '');
  const [notes, setNotes] = useState(record?.notes || '');
  const [parentSignature, setParentSignature] = useState<string | undefined>(record?.parentSignature);
  const [teacherSignature, setTeacherSignature] = useState<string | undefined>(record?.teacherSignature);
  const [aiSummary, setAiSummary] = useState(record?.aiSummary || '');
  const [isGenerating, setIsGenerating] = useState(false);

  // Set default times if switching status
  useEffect(() => {
    if (status === AttendanceStatus.PRESENT && !entryTime) {
      const now = new Date();
      setEntryTime(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
    }
    if (status === AttendanceStatus.EXITED && !exitTime) {
      const now = new Date();
      setExitTime(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
    }
  }, [status]);

  const handleGenerateReport = async () => {
    if (!notes.trim()) return;
    setIsGenerating(true);
    const report = await generateDailyReport(student.name, notes);
    setAiSummary(report);
    setIsGenerating(false);
  };

  const handleSave = () => {
    const updatedRecord: AttendanceRecord = {
      id: record?.id || crypto.randomUUID(),
      studentId: student.id,
      date: dateStr,
      status,
      entryTime: status === AttendanceStatus.PRESENT || status === AttendanceStatus.EXITED ? entryTime : undefined,
      exitTime: status === AttendanceStatus.EXITED ? exitTime : undefined,
      notes: notes,
      parentSignature: status === AttendanceStatus.EXITED ? parentSignature : undefined,
      teacherSignature: status === AttendanceStatus.EXITED ? teacherSignature : undefined,
      aiSummary: aiSummary
    };
    onSave(updatedRecord);
    onClose();
  };

  const isReadOnly = record?.status === AttendanceStatus.EXITED;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <img src={student.avatarUrl} alt={student.name} className="w-12 h-12 rounded-full border-2 border-indigo-100" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">{student.name}</h2>
              <p className="text-sm text-gray-500">{student.section} - {dateStr}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8 flex-1">
          
          {/* Status Selection */}
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setStatus(AttendanceStatus.PRESENT)}
              className={`p-4 rounded-lg border-2 flex flex-col items-center gap-2 transition-all ${
                status === AttendanceStatus.PRESENT 
                  ? 'border-green-500 bg-green-50 text-green-700' 
                  : 'border-gray-200 hover:border-green-200 text-gray-600'
              }`}
            >
              <CheckCircle className="w-6 h-6" />
              <span className="font-semibold">Ingresso</span>
            </button>
            <button
              onClick={() => setStatus(AttendanceStatus.ABSENT)}
              className={`p-4 rounded-lg border-2 flex flex-col items-center gap-2 transition-all ${
                status === AttendanceStatus.ABSENT 
                  ? 'border-red-500 bg-red-50 text-red-700' 
                  : 'border-gray-200 hover:border-red-200 text-gray-600'
              }`}
            >
              <AlertTriangle className="w-6 h-6" />
              <span className="font-semibold">Assenza</span>
            </button>
            <button
              onClick={() => setStatus(AttendanceStatus.EXITED)}
              disabled={record?.status !== AttendanceStatus.PRESENT && record?.status !== AttendanceStatus.EXITED}
              className={`p-4 rounded-lg border-2 flex flex-col items-center gap-2 transition-all ${
                status === AttendanceStatus.EXITED 
                  ? 'border-blue-500 bg-blue-50 text-blue-700' 
                  : 'border-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Clock className="w-6 h-6" />
              <span className="font-semibold">Uscita</span>
            </button>
          </div>

          {/* Logic based on status */}
          {status === AttendanceStatus.PRESENT && (
            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <label className="block text-sm font-medium text-green-800 mb-2">Orario di Ingresso</label>
              <input 
                type="time" 
                value={entryTime}
                onChange={(e) => setEntryTime(e.target.value)}
                className="block w-full px-3 py-2 border border-green-300 rounded-md focus:ring-green-500 focus:border-green-500"
              />
            </div>
          )}

          {status === AttendanceStatus.EXITED && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="grid grid-cols-2 gap-4">
                 <div className="bg-green-50 p-4 rounded-lg border border-green-100 opacity-75">
                  <label className="block text-sm font-medium text-green-800 mb-2">Ingresso</label>
                  <input type="time" value={entryTime} disabled className="block w-full bg-transparent border-0 font-bold text-lg text-green-900"/>
                 </div>
                 <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <label className="block text-sm font-medium text-blue-800 mb-2">Uscita</label>
                  <input 
                    type="time" 
                    value={exitTime}
                    onChange={(e) => setExitTime(e.target.value)}
                    className="block w-full px-3 py-2 border border-blue-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-lg font-bold"
                  />
                 </div>
               </div>

               {/* Notes & AI */}
               <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                 <label className="block text-sm font-medium text-gray-700 mb-2">Note della giornata (Pasti, Sonno, Attività)</label>
                 <textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm mb-3"
                    placeholder="Es: Ha mangiato tutto, ha dormito 2 ore..."
                 />
                 
                 <div className="flex gap-2 items-start">
                   <button 
                    onClick={handleGenerateReport}
                    disabled={isGenerating || !notes}
                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                   >
                     {isGenerating ? 'Generazione in corso...' : (
                       <>
                         <Sparkles className="w-3 h-3 mr-1" />
                         Genera Diario AI
                       </>
                     )}
                   </button>
                 </div>
                 
                 {aiSummary && (
                   <div className="mt-3 p-3 bg-white rounded border border-indigo-100 text-sm text-gray-600 italic">
                      <p className="font-semibold text-indigo-600 not-italic text-xs mb-1">Report Generato:</p>
                      {aiSummary}
                   </div>
                 )}
               </div>

               {/* Signatures */}
               <div className="grid md:grid-cols-2 gap-6">
                 <SignaturePad 
                    label="Firma Genitore/Tutore" 
                    onEnd={setParentSignature} 
                    initialData={parentSignature}
                 />
                 <SignaturePad 
                    label="Firma Insegnante" 
                    onEnd={setTeacherSignature}
                    initialData={teacherSignature}
                 />
               </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
          >
            Annulla
          </button>
          <button 
            onClick={handleSave}
            disabled={status === AttendanceStatus.NOT_SET}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            Salva Registro
          </button>
        </div>

      </div>
    </div>
  );
};

export default StudentModal;