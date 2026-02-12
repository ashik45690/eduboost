
import React, { useState, useEffect } from 'react';
import { FaArrowLeft, FaArrowRight, FaSave, FaCheck } from 'react-icons/fa';

const CreateExams = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    emails: [],
    questions: []
  });
  const [errors, setErrors] = useState({});
  const [emailInput, setEmailInput] = useState('');
  const [questionInput, setQuestionInput] = useState({ text: '', answer: '' });

  // Auto-save to localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('examDraft');
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData));
      } catch (error) {
        console.error('Error parsing saved data:', error);
        localStorage.removeItem('examDraft');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('examDraft', JSON.stringify(formData));
  }, [formData]);

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.title.trim()) newErrors.title = 'Title is required';
      if (!formData.description.trim()) newErrors.description = 'Description is required';
      if (!formData.startDate) newErrors.startDate = 'Start date is required';
      if (!formData.endDate) newErrors.endDate = 'End date is required';
      if (!formData.startTime) newErrors.startTime = 'Start time is required';
      if (!formData.endTime) newErrors.endTime = 'End time is required';
      if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
        newErrors.endDate = 'End date must be after start date';
      }
      if (formData.startDate && formData.endDate && formData.startTime && formData.endTime &&
          new Date(formData.startDate).toDateString() === new Date(formData.endDate).toDateString() &&
          formData.startTime >= formData.endTime) {
        newErrors.endTime = 'End time must be after start time on the same day';
      }
    } else if (step === 2) {
      if (formData.emails.length === 0) newErrors.emails = 'At least one email is required';
    } else if (step === 3) {
      if (formData.questions.length === 0) newErrors.questions = 'At least one question is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const addEmail = () => {
    if (emailInput && !formData.emails.includes(emailInput)) {
      setFormData({ ...formData, emails: [...formData.emails, emailInput] });
      setEmailInput('');
    }
  };

  const removeEmail = (email) => {
    setFormData({ ...formData, emails: formData.emails.filter(e => e !== email) });
  };

  const addQuestion = () => {
    if (questionInput.text && questionInput.answer) {
      setFormData({ ...formData, questions: [...formData.questions, questionInput] });
      setQuestionInput({ text: '', answer: '' });
    }
  };

  const removeQuestion = (index) => {
    setFormData({ ...formData, questions: formData.questions.filter((_, i) => i !== index) });
  };

  const handlePublish = () => {
    // Here you would typically send the data to the server
    console.log('Publishing exam:', formData);
    // Clear draft
    localStorage.removeItem('examDraft');
    // Reset form
    setFormData({
      title: '',
      description: '',
      startDate: '',
      endDate: '',
      startTime: '',
      endTime: '',
      emails: [],
      questions: []
    });
    setCurrentStep(1);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Basic Details</h2>
            <div>
              <label className="block text-sm font-medium">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                required
              />
              {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                rows="4"
                required
              />
              {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded"
                  required
                />
                {errors.startDate && <p className="text-red-500 text-sm">{errors.startDate}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium">End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded"
                  required
                />
                {errors.endDate && <p className="text-red-500 text-sm">{errors.endDate}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Start Time</label>
                <input
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded"
                  required
                />
                {errors.startTime && <p className="text-red-500 text-sm">{errors.startTime}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium">End Time</label>
                <input
                  type="time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded"
                  required
                />
                {errors.endTime && <p className="text-red-500 text-sm">{errors.endTime}</p>}
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Add Student Emails</h2>
            <div className="flex gap-2">
              <input
                type="email"
                value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter student email"
                className="flex-1 p-2 border rounded"
              />
              <button onClick={addEmail} className="bg-blue-500 text-white px-4 py-2 rounded">Add</button>
            </div>
            {errors.emails && <p className="text-red-500 text-sm">{errors.emails}</p>}
            <div className="space-y-2">
              {formData.emails.map((email, index) => (
                <div key={index} className="flex justify-between items-center bg-gray-100 p-2 rounded">
                  <span>{email}</span>
                  <button onClick={() => removeEmail(email)} className="text-red-500">Remove</button>
                </div>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Add Questions</h2>
            <div className="space-y-2">
              <input
                type="text"
                value={questionInput.text}
                onChange={(e) => setQuestionInput({ ...questionInput, text: e.target.value })}
                placeholder="Question text"
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                value={questionInput.answer}
                onChange={(e) => setQuestionInput({ ...questionInput, answer: e.target.value })}
                placeholder="Correct answer"
                className="w-full p-2 border rounded"
              />
              <button onClick={addQuestion} className="bg-blue-500 text-white px-4 py-2 rounded">Add Question</button>
            </div>
            {errors.questions && <p className="text-red-500 text-sm">{errors.questions}</p>}
            <div className="space-y-2">
              {formData.questions.map((question, index) => (
                <div key={index} className="bg-gray-100 p-4 rounded">
                  <p><strong>Question:</strong> {question.text}</p>
                  <p><strong>Answer:</strong> {question.answer}</p>
                  <button onClick={() => removeQuestion(index)} className="text-red-500 mt-2">Remove</button>
                </div>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Review and Publish</h2>
            <div className="bg-gray-50 p-4 rounded">
              <h3 className="font-semibold">Basic Details</h3>
              <p><strong>Title:</strong> {formData.title}</p>
              <p><strong>Description:</strong> {formData.description}</p>
              <p><strong>Start:</strong> {formData.startDate} {formData.startTime}</p>
              <p><strong>End:</strong> {formData.endDate} {formData.endTime}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded">
              <h3 className="font-semibold">Students ({formData.emails.length})</h3>
              <ul className="list-disc list-inside">
                {formData.emails.map((email, index) => <li key={index}>{email}</li>)}
              </ul>
            </div>
            <div className="bg-gray-50 p-4 rounded">
              <h3 className="font-semibold">Questions ({formData.questions.length})</h3>
              {formData.questions.map((question, index) => (
                <div key={index} className="mb-2">
                  <p><strong>Q{index + 1}:</strong> {question.text}</p>
                  <p><strong>Answer:</strong> {question.answer}</p>
                </div>
              ))}
            </div>
            <button onClick={handlePublish} className="bg-green-500 text-white px-6 py-2 rounded flex items-center gap-2">
              <FaCheck /> Publish Exam
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold">Create Exam</h1>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <FaSave /> Auto-saved as draft
          </div>
        </div>
        <div className="flex items-center space-x-4">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                currentStep >= step ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                {step}
              </div>
              {step < 4 && <div className={`w-16 h-1 ${currentStep > step ? 'bg-blue-500' : 'bg-gray-300'}`}></div>}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm mt-2">
          <span>Basic Details</span>
          <span>Student Emails</span>
          <span>Questions</span>
          <span>Review & Publish</span>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        {renderStep()}
      </div>

      <div className="flex justify-between mt-6">
        {currentStep > 1 && (
          <button onClick={handlePrev} className="bg-gray-500 text-white px-4 py-2 rounded flex items-center gap-2">
            <FaArrowLeft /> Previous
          </button>
        )}
        {currentStep < 4 && (
          <button onClick={handleNext} className="bg-blue-500 text-white px-4 py-2 rounded flex items-center gap-2 ml-auto">
            Next <FaArrowRight />
          </button>
        )}
      </div>
    </div>
  );
};

export default CreateExams;
