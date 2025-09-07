import React from "react";
import "./FridaySchedule.css";

// دالة لتوليد كل أيام الجمعة في السنة
function generateFridays(year) {
  const fridays = [];
  let date = new Date(year, 0, 1);

  // نجيب أول جمعة في السنة
  while (date.getDay() !== 5) {
    date.setDate(date.getDate() + 1);
  }

  // نضيف كل جمعة في السنة للقائمة
  while (date.getFullYear() === year) {
    fridays.push(`${date.getDate()}/${date.getMonth() + 1}`);
    date.setDate(date.getDate() + 7);
  }
  return fridays;
}

// باترن ثابت أول 5 أسابيع (التقسيمة الصح)
const basePattern = [
  {
    firstShift: ["موسى", "بنيامين"],
    firstSupervisor: "موسى",
    secondShift: ["سمعان", "يوسف", "تادرس"],
    secondSupervisor: "تادرس",
  },
  {
    firstShift: ["يوسف", "سمعان"],
    firstSupervisor: "يوسف",
    secondShift: ["موسى", "بنيامين", "تادرس"],
    secondSupervisor: "بنيامين",
  },
  {
    firstShift: ["موسى", "سمعان"],
    firstSupervisor: "سمعان",
    secondShift: ["بنيامين", "يوسف", "تادرس"],
    secondSupervisor: "يوسف",
  },
  {
    firstShift: ["موسى", "بنيامين", "تادرس"],
    firstSupervisor: "تادرس",
    secondShift: ["سمعان", "يوسف"],
    secondSupervisor: "سمعان",
  },
  {
    firstShift: ["سمعان", "بنيامين"],
    firstSupervisor: "بنيامين",
    secondShift: [ "تادرس","موسى", "يوسف"],
    secondSupervisor: "موسى",
  },
];

// دالة لتوليد البلوكات مع تجنب تكرار المشرف في بداية البلوك التالي
function rotatePatternSafely(blockIndex, lastSupervisor) {
  const people = ["موسى", "بنيامين", "سمعان"];

  // نحدد الشخص اللي المفروض يبدأ به البلوك بناءً على الدورات (rotation)
  const rotationIndex = blockIndex % people.length;
  let rotatedPeople = people.slice(rotationIndex).concat(people.slice(0, rotationIndex));

  // لو المشرف الأخير في البلوك السابق هو نفس الشخص اللي المفروض يبدأ به البلوك الحالي
  // بنعمل تبديل مؤقت عشان ما يحصلش تكرار
  if (lastSupervisor && lastSupervisor === rotatedPeople[0]) {
    // نغير ترتيب الأسماء عشان ما يحصلش تكرار للمشرف
    rotatedPeople = rotatedPeople.slice(1).concat(rotatedPeople.slice(0, 1));
  }

  // الآن، نستخدم الترتيب الجديد للأسماء
  return basePattern.map((week) => {
    const swap = (name) => {
      if (people.includes(name)) {
        // نرجع الشخص الجديد من القائمة المبدّلة
        const originalIndex = people.indexOf(name);
        return rotatedPeople[originalIndex];
      }
      return name;
    };

    return {
      firstShift: week.firstShift.map(swap),
      firstSupervisor: swap(week.firstSupervisor),
      secondShift: week.secondShift.map(swap),
      secondSupervisor: swap(week.secondSupervisor),
    };
  });
}

export default function FridaySchedule() {
  const year = 2026;
  const fridays = generateFridays(year);

  const schedules = [];
  const totalBlocks = Math.ceil(fridays.length / 5);
  let lastSupervisor = null; // متغير لتخزين المشرف الأخير في كل بلوك

  for (let block = 0; block < totalBlocks; block++) {
    const pattern = rotatePatternSafely(block, lastSupervisor); 
    const weeks = pattern.map((week, i) => ({
      date: fridays[block * 5 + i],
      ...week,
    }));
    schedules.push(weeks);

    const lastWeek = weeks[weeks.length - 1];
    if (lastWeek) {
      lastSupervisor = lastWeek.secondSupervisor;
    }
  }

  return (
    <div className="container">
      <h1>جدول يوم الجمعة {year}</h1>
      {schedules.map((block, blockIndex) => (
        <table key={blockIndex} style={{ marginBottom: "40px" }}>
          <thead>
            <tr>
              <th>التاريخ</th>
              <th>الشفت الأول</th>
              <th>مشرف (1)</th>
              <th>الشفت الثاني</th>
              <th>مشرف (2)</th>
            </tr>
          </thead>
          <tbody>
            {block.map(
              (row, i) =>
                row.date && (
                  <tr key={i}>
                    <td>{row.date}</td>
                    <td>{row.firstShift.join(" + ")}</td>
                    <td className="supervisor">
                      {row.firstSupervisor}
                    </td>
                    <td>{row.secondShift.join(" + ")}</td>
                    <td className="supervisor">
                      {row.secondSupervisor}
                    </td>
                  </tr>
                )
            )}
          </tbody>
        </table>
      ))}
    </div>
  );
}