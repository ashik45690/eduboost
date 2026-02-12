import React, { useState } from 'react';

export default function EnrolledExams() {
  const [searchCode, setSearchCode] = useState('');


  const enrolledExams = [
    {
      id: 1,
      name: 'Mathematics Final Exam',
      date: '2023-12-15',
      time: '10:00 AM',
      status: 'Upcoming',
      duration: '2 hours',
      accessCode: 'MATH123',
    },
    {
      id: 2,
      name: 'Physics Midterm',
      date: '2023-11-20',
      time: '2:00 PM',
      status: 'Ongoing',
      duration: '1.5 hours',
      accessCode: 'PHYS456',
    },
    {
      id: 3,
      name: 'Chemistry Lab Test',
      date: '2023-12-05',
      time: '9:00 AM',
      status: 'Completed',
      duration: '3 hours',
      accessCode: 'CHEM789',
      score: '88%',
    },
    {
      id: 4,
      name: 'Biology Quiz',
      date: '2023-11-10',
      time: '11:00 AM',
      status: 'Completed',
      duration: '45 minutes',
      accessCode: 'BIO101',
      score: '95%',
    },
  ];

  const filteredExams = enrolledExams.filter(exam =>
    exam.accessCode.toLowerCase().includes(searchCode.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-blue-500';
      case 'Ongoing':
        return 'bg-yellow-500';
      case 'Completed':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Enrolled Exams</h2>

      
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by Access Code..."
          value={searchCode}
          onChange={(e) => setSearchCode(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExams.map((exam) => (
          <div
            key={exam.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{exam.name}</h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(
                  exam.status
                )}`}
              >
                {exam.status}
              </span>
            </div>
            <div className="space-y-2 mb-4">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Schedule:</span> {exam.date} at {exam.time}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Time Limit:</span> {exam.duration}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Access Code:</span> {exam.accessCode}
              </p>
              {exam.score && (
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Score:</span> {exam.score}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              {exam.status === 'Completed' ? (
                <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md font-medium hover:bg-green-700 transition-colors duration-300">
                  View Results
                </button>
              ) : (
                <button className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md font-medium hover:bg-indigo-700 transition-colors duration-300">
                  Take Exam
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
