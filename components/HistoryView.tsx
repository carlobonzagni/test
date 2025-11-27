import React from 'react';
import { AttendanceRecord, Student, AttendanceStatus } from '../types';
import { Check, X, LogOut, FileText } from 'lucide-react';

interface HistoryViewProps {
  records: AttendanceRecord[];
  students: Student[];
}

const HistoryView: React.FC<HistoryViewProps> = ({ records, students }) => {
  // Sort records by date descending
  const sortedRecords = [...records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getStudent = (id: string) => students.find(s => s.id === id);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-900">Data</th>
              <th className="px-6 py-4 font-semibold text-gray-900">Alunno</th>
              <th className="px-6 py-4 font-semibold text-gray-900">Stato</th>
              <th className="px-6 py-4 font-semibold text-gray-900">Orari</th>
              <th className="px-6 py-4 font-semibold text-gray-900">Note & Firme</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedRecords.length === 0 ? (
                <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">Nessun registro presente nello storico.</td>
                </tr>
            ) : (
                sortedRecords.map((record) => {
                const student = getStudent(record.studentId);
                return (
                    <tr key={record.id} className="hover:bg-gray-50/50">
                    <td className="px-6 py-4 text-gray-600 font-mono">{record.date}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                        {student?.name || 'Sconosciuto'}
                    </td>
                    <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                        ${record.status === AttendanceStatus.PRESENT ? 'bg-green-100 text-green-800 border-green-200' :
                        record.status === AttendanceStatus.ABSENT ? 'bg-red-100 text-red-800 border-red-200' :
                        'bg-blue-100 text-blue-800 border-blue-200'}`}>
                        {record.status}
                        </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                        {record.status === AttendanceStatus.ABSENT ? '-' : (
                            <div className="flex flex-col text-xs">
                                <span>IN: {record.entryTime || '--:--'}</span>
                                {record.exitTime && <span>OUT: {record.exitTime}</span>}
                            </div>
                        )}
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                            {record.notes && <FileText className="w-4 h-4 text-gray-400" title={record.notes} />}
                            {record.parentSignature && (
                                <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded border border-indigo-100">
                                    Firmato
                                </span>
                            )}
                        </div>
                    </td>
                    </tr>
                );
                })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoryView;