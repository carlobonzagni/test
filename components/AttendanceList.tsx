import React from 'react';
import { Student, AttendanceRecord, AttendanceStatus } from '../types';
import { User, Clock, AlertCircle, CheckCircle2, LogOut } from 'lucide-react';

interface AttendanceListProps {
  students: Student[];
  records: AttendanceRecord[];
  onSelectStudent: (student: Student) => void;
}

const AttendanceList: React.FC<AttendanceListProps> = ({ students, records, onSelectStudent }) => {
  
  const getRecord = (studentId: string) => records.find(r => r.studentId === studentId);

  const getStatusColor = (status: AttendanceStatus = AttendanceStatus.NOT_SET) => {
    switch (status) {
      case AttendanceStatus.PRESENT: return 'bg-green-100 text-green-800 border-green-200';
      case AttendanceStatus.ABSENT: return 'bg-red-100 text-red-800 border-red-200';
      case AttendanceStatus.EXITED: return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  const getStatusIcon = (status: AttendanceStatus = AttendanceStatus.NOT_SET) => {
    switch (status) {
      case AttendanceStatus.PRESENT: return <CheckCircle2 className="w-5 h-5" />;
      case AttendanceStatus.ABSENT: return <AlertCircle className="w-5 h-5" />;
      case AttendanceStatus.EXITED: return <LogOut className="w-5 h-5" />;
      default: return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {students.map(student => {
        const record = getRecord(student.id);
        const status = record?.status || AttendanceStatus.NOT_SET;

        return (
          <div 
            key={student.id}
            onClick={() => onSelectStudent(student)}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 cursor-pointer hover:shadow-md transition-all hover:border-indigo-300 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                    <img 
                        src={student.avatarUrl} 
                        alt={student.name} 
                        className="w-14 h-14 rounded-full object-cover border-2 border-gray-100 group-hover:border-indigo-100 transition-colors"
                    />
                    <div className={`absolute -bottom-1 -right-1 rounded-full p-1 border-2 border-white ${
                        status === AttendanceStatus.PRESENT ? 'bg-green-500' : 
                        status === AttendanceStatus.ABSENT ? 'bg-red-500' :
                        status === AttendanceStatus.EXITED ? 'bg-blue-500' : 'bg-gray-300'
                    }`}></div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg leading-tight">{student.name}</h3>
                  <p className="text-gray-500 text-sm">{student.section}</p>
                </div>
              </div>
            </div>

            <div className={`rounded-lg px-3 py-2 flex items-center justify-between border ${getStatusColor(status)}`}>
              <span className="font-semibold text-sm flex items-center gap-2">
                {getStatusIcon(status)}
                {status}
              </span>
              <span className="text-xs font-mono font-medium opacity-80">
                {status === AttendanceStatus.PRESENT && record?.entryTime}
                {status === AttendanceStatus.EXITED && `${record?.entryTime} - ${record?.exitTime}`}
              </span>
            </div>
            
            {status === AttendanceStatus.EXITED && record?.aiSummary && (
                <div className="mt-3 text-xs text-gray-500 line-clamp-2 border-t pt-2 border-gray-100">
                    <span className="font-semibold">Diario:</span> {record.aiSummary}
                </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AttendanceList;