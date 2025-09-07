import React from "react";
import "./FridaySchedule.css";

// أسماء الموظفين
const people = ["تادرس", "موسى", "بنيامين", "يوسف", "سمعان"];

// الباترن الأساسي (10 أسابيع)
const basePattern = [
  // الأسابيع 1 – 5
  [
    { firstShift: ["تادرس", "موسى", "بنيامين"], secondShift: ["يوسف", "سمعان"] },
    { firstShift: ["يوسف", "تادرس", "سمعان"], secondShift: ["بنيامين", "موسى"] },
    { firstShift: ["بنيامين", "يوسف"], secondShift: ["موسى", "تادرس", "سمعان"] },
    { firstShift: ["موسى", "تادرس", "بنيامين"], secondShift: ["سمعان", "يوسف"] },
    { firstShift: ["سمعان", "موسى"], secondShift: ["تادرس", "يوسف", "بنيامين"] },
  ],
  // الأسابيع 6 – 10
  [
    { firstShift: ["تادرس", "يوسف", "سمعان"], secondShift: ["موسى", "بنيامين"] },
    { firstShift: ["موسى", "تادرس", "بنيامين"], secondShift: ["يوسف", "سمعان"] },
    { firstShift: ["يوسف", "بنيامين"], secondShift: ["تادرس", "موسى", "سمعان"] },
    { firstShift: ["سمعان", "تادرس", "يوسف"], secondShift: ["بنيامين", "موسى"] },
    { firstShift: ["بنيامين", "موسى"], secondShift: ["سمعان", "تادرس", "يوسف"] },
  ],
];

// دالة لتوليد كل أيام الأحد في السنة
function generateSundays(year) {
  const sundays = [];
  let date = new Date(year, 0, 1);

  // نجيب أول أحد
  while (date.getDay() !== 0) {
    date.setDate(date.getDate() + 1);
  }

  // نضيف كل الأحد
  while (date.getFullYear() === year) {
    sundays.push(new Date(date));
    date.setDate(date.getDate() + 7);
  }
  return sundays;
}

export default function SundaySchedule() {
  const year = 2026;
  const sundays = generateSundays(year);

  // نقسم التواريخ بلوكات من 5 أسابيع
  const blocks = [];
  for (let i = 0; i < sundays.length; i += 5) {
    blocks.push(sundays.slice(i, i + 5));
  }

  return (
    <div className="container">
      <h1>جدول يوم الأحد {year}</h1>

      {blocks.map((block, blockIndex) => {
        // نحدد أي جدول باترن نستخدم (0 أو 1)
        const pattern = basePattern[blockIndex % 2];

        return (
          <table
            key={blockIndex}
            border="1"
            cellPadding="8"
            style={{
              marginBottom: "30px",
              borderCollapse: "collapse",
              width: "100%",
              textAlign: "center",
            }}
          >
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
              {block.map((date, i) => {
                const week = pattern[i];
                if (!week) return null;

                return (
                  <tr key={i}>
                    <td>
                      {date.getDate()}/{date.getMonth() + 1}
                    </td>
                    <td>{week.firstShift.join(" + ")}</td>
                    <td>{week.firstShift[0]}</td>
                    <td>{week.secondShift.join(" + ")}</td>
                    <td>{week.secondShift[0]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        );
      })}
    </div>
  );
}
