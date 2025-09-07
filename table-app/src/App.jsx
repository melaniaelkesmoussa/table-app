import React, { useState } from "react";
import FridaySchedule from "./FridaySchedule";
import SundaySchedule from "./SundaySchedule";
import "./App.css"; // ملف CSS للتنسيق

function App() {
  const [activeTab, setActiveTab] = useState("friday");

  return (
    <div className="app-container">
      <h1 className="app-title">جدول الشفتات السنوي </h1>

      {/* الأزرار */}
      <div className="tabs">
        <button
          className={activeTab === "friday" ? "tab active" : "tab"}
          onClick={() => setActiveTab("friday")}
        >
          جدول الجمعة
        </button>
        <button
          className={activeTab === "sunday" ? "tab active" : "tab"}
          onClick={() => setActiveTab("sunday")}
        >
          جدول الأحد
        </button>
      </div>

      {/* عرض الجدول حسب التاب */}
      <div className="schedule-container">
        {activeTab === "friday" && <FridaySchedule />}
        {activeTab === "sunday" && <SundaySchedule />}
      </div>
    </div>
  );
}

export default App;
