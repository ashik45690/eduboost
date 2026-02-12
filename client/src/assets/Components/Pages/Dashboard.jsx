import { BsGraphUpArrow } from "react-icons/bs";
import { TfiWrite } from "react-icons/tfi";
import { FaUserGraduate, FaBars } from "react-icons/fa";
import MyExams from "../Dashboard/MyExams";
import { useState } from "react";
import EnrolledExams from "../Dashboard/EnrolledExams";
import ExamAnalytics from "../Analytics/ExamAnalytics";


export default function Dashboard() {

  const [DashboardPage, setDashboardPage] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const MenuItemClass =
    "flex items-center gap-3 hover:scale-105 duration-300 hover:font-semibold";

  return (
    <div className="min-h-screen flex bg-white">
      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-transparent backdrop-blur-md z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      <aside className={`fixed top-0 left-0 h-screen  w-64 bg-indigo-600 text-white p-6 transform transition-transform duration-300 z-50 md:static md:translate-x-0 md:block md:w-64 md:h-screen ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <h2 className="font-bold text-white text-2xl mb-8">Dashboard</h2>

        <ul className="space-y-4 cursor-pointer">
          <li className={MenuItemClass} onClick={()=>{setDashboardPage('Dashboard'); setIsSidebarOpen(false);}}>
            Dashboard <span>{<BsGraphUpArrow className="text-lg" />}</span>
          </li>
          <li className={MenuItemClass} onClick={()=>{setDashboardPage('My Exams'); setIsSidebarOpen(false);}}>
            My Exams <span>{<FaUserGraduate className="text-lg" />}</span>
          </li>
          <li className={MenuItemClass} onClick={()=>{setDashboardPage('Enrolled Exams'); setIsSidebarOpen(false);}}>
            Enrolled Exams <span>{<TfiWrite className="text-lg" />}</span>
          </li>
        </ul>
      </aside>

      <main className="flex-1 p-6">
        {/* Hamburger menu for mobile */}
        <button
          className="md:hidden mb-4 p-2 bg-indigo-600 text-white rounded"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          <FaBars />
        </button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold  Capitalize">
            Welcome to the{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-blue-600 bg-clip-text text-transparent">
              {" "}
              Dashboard
            </span>
          </h1>
          <p>Manage Your Exams and Progress</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-orange-400 to-orange-500 p-5 rounded-lg shadow hover:scale-105 duration-300">
            <h3 className="text-white">Total Exams</h3>
            <p className="text-2xl text-white font-bold">5</p>
          </div>

          <div className="bg-gradient-to-r from-blue-400 to-indigo-500 p-5 rounded-lg shadow hover:scale-105 duration-300">
            <h3 className="text-white">Enrolled</h3>
            <p className="text-2xl text-white font-bold">2</p>
          </div>

          <div className="bg-gradient-to-r from-green-400 to-green-500 p-5 rounded-lg shadow hover:scale-105 duration-300">
            <h3 className="text-white">Completed</h3>
            <p className="text-2xl text-white font-bold">1</p>
          </div>
        </div>


        <div >
          {DashboardPage === "Dashboard" ? <><ExamAnalytics/></> : null}
          {DashboardPage === "My Exams" ? <MyExams /> : null}
          {DashboardPage === "Enrolled Exams" ? (<><EnrolledExams/></>
          ) : null}
        </div>

      </main>
    </div>
  );
}
