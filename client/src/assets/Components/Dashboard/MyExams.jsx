import React, { useState } from 'react';
import Button from '../Common/Button';
import CreateExam from '../Exams/CreateExams';

export default function MyExams() {

  const myExams = [
    {
      id: 1,
      name: 'Mathematics Final Exam',
      status: 'Published',
      studentCount: 45,
      averageScore: '78%',
      createdDate: '2023-11-15',
    },
    {
      id: 2,
      name: 'Physics Midterm',
      status: 'Draft',
      studentCount: 0,
      averageScore: 'N/A',
      createdDate: '2023-11-20',
    },
    {
      id: 3,
      name: 'Chemistry Lab Test',
      status: 'Published',
      studentCount: 32,
      averageScore: '85%',
      createdDate: '2023-12-05',
    },
    {
      id: 4,
      name: 'Biology Quiz',
      status: 'Draft',
      studentCount: 0,
      averageScore: 'N/A',
      createdDate: '2023-11-10',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Published':
        return 'bg-green-500';
      case 'Draft':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Exams</h2>
        <Link to="/create-exam" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Create Exam</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myExams.map((exam) => (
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
                <span className="font-medium">Students:</span> {exam.studentCount}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Average Score:</span> {exam.averageScore}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Created:</span> {exam.createdDate}
              </p>
            </div>
            <div className="flex gap-2">
              {exam.status === 'Draft' ? (
                <>
                  <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md font-medium hover:bg-blue-700 transition-colors duration-300">
                    Edit
                  </button>
                  <button className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md font-medium hover:bg-red-700 transition-colors duration-300">
                    Delete
                  </button>
                </>
              ) : (
                <>
                  <button className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md font-medium hover:bg-indigo-700 transition-colors duration-300">
                    View
                  </button>
                  <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md font-medium hover:bg-green-700 transition-colors duration-300">
                    Analytics
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
