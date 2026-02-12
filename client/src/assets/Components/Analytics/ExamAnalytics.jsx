import React, { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function ExamAnalytics() {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

 
  const students = [
    { name: 'Ashik', email: 'ashik@example.com', score: 85, percentage: 85, timeTaken: '1h 30m' },
    { name: 'Ashraf', email: 'ashraf@example.com', score: 92, percentage: 92, timeTaken: '1h 15m' },
    { name: 'Nibraz', email: 'nib@example.com', score: 78, percentage: 78, timeTaken: '1h 45m' },
    { name: 'shamil', email: 'shamil@example.com', score: 88, percentage: 88, timeTaken: '1h 20m' },
    { name: 'lollo', email: 'lollo@example.com', score: 95, percentage: 95, timeTaken: '1h 10m' },
  ];

  const questionPerformance = [
    { question: 'Q1', correctPercentage: 90  },
    { question: 'Q2', correctPercentage: 85 },
    { question: 'Q3', correctPercentage: 78 },
    { question: 'Q4', correctPercentage: 92 },
    { question: 'Q5', correctPercentage: 88 },
  ];

  const totalStudents = students.length;
  const averageScore = Math.round(students.reduce((sum, student) => sum + student.score, 0) / totalStudents);
  const highestScore = Math.max(...students.map(student => student.score));
  const lowestScore = Math.min(...students.map(student => student.score));

  const sortedStudents = useMemo(() => {
    let sortableItems = [...students];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {

          console.log(a[sortConfig.key],'jjjjj');console.log(b[sortConfig.key],'jjjjj');
          
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [students, sortConfig]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Exam Analytics</h2>

      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-blue-500 text-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Total Students</h3>
          <p className="text-2xl font-bold">{totalStudents}</p>
        </div>
        <div className="bg-green-500 text-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Average Score</h3>
          <p className="text-2xl font-bold">{averageScore}%</p>
        </div>
        <div className="bg-yellow-500 text-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Highest Score</h3>
          <p className="text-2xl font-bold">{highestScore}%</p>
        </div>
        <div className="bg-red-500 text-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Lowest Score</h3>
          <p className="text-2xl font-bold">{lowestScore}%</p>
        </div>
      </div>

      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Student Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 cursor-pointer" onClick={() => requestSort('name')}>
                  Name {sortConfig.key === 'name' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
                <th className="px-4 py-2 cursor-pointer" onClick={() => requestSort('email')}>
                  Email {sortConfig.key === 'email' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
                <th className="px-4 py-2 cursor-pointer" onClick={() => requestSort('score')}>
                  Score {sortConfig.key === 'score' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
                <th className="px-4 py-2 cursor-pointer" onClick={() => requestSort('percentage')}>
                  Percentage {sortConfig.key === 'percentage' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
                <th className="px-4 py-2 cursor-pointer" onClick={() => requestSort('timeTaken')}>
                  Time Taken {sortConfig.key === 'timeTaken' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedStudents.map((student, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 py-2">{student.name}</td>
                  <td className="px-4 py-2">{student.email}</td>
                  <td className="px-4 py-2">{student.score}</td>
                  <td className="px-4 py-2">{student.percentage}%</td>
                  <td className="px-4 py-2">{student.timeTaken}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

  
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Question Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={questionPerformance}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="question" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="correctPercentage" fill="#8884d8" name="% Correct"  />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
