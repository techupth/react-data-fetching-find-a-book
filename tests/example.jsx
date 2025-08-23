// import React, { useState } from "react";

// function App() {
//   // State สำหรับเก็บค่าที่ผู้ใช้ป้อนในช่องค้นหา
//   const [query, setQuery] = useState("");
//   // State สำหรับเก็บรายการหนังสือที่ได้จาก API
//   const [books, setBooks] = useState([]);
//   // State สำหรับจัดการสถานะการโหลดข้อมูล
//   const [loading, setLoading] = useState(false);
//   // State สำหรับจัดการข้อผิดพลาดที่อาจเกิดขึ้น
//   const [error, setError] = useState(null);

//   /**
//    * ฟังก์ชันสำหรับจัดการการส่งฟอร์มเพื่อค้นหาหนังสือ
//    * ฟังก์ชันนี้จะถูกเรียกเมื่อผู้ใช้กด Enter ในช่องค้นหา
//    */
//   const handleSearch = async (e) => {
//     e.preventDefault(); // ป้องกันไม่ให้ฟอร์มรีโหลดหน้าเว็บ
//     if (!query) {
//       return; // ถ้าช่องค้นหาว่างเปล่า, ไม่ต้องทำอะไรต่อ
//     }

//     setLoading(true); // ตั้งค่าสถานะการโหลดเป็น true
//     setError(null); // รีเซ็ตข้อผิดพลาดเก่า
//     setBooks([]); // ล้างผลลัพธ์การค้นหาครั้งก่อน

//     try {
//       // ส่งคำขอ (request) ไปยัง Google Books API
//       const response = await fetch(
//         `https://www.googleapis.com/books/v1/volumes?q=${query}`
//       );
      
//       // ตรวจสอบว่าการตอบกลับ (response) จากเซิร์ฟเวอร์สำเร็จหรือไม่
//       if (!response.ok) {
//         throw new Error("เกิดข้อผิดพลาดบางอย่าง! กรุณาลองใหม่อีกครั้ง");
//       }
      
//       // แปลงข้อมูลที่ตอบกลับมาเป็น JSON
//       const data = await response.json();
//       // อัปเดต State ของหนังสือด้วยข้อมูลที่ได้รับ (ถ้าไม่มีข้อมูลให้เป็น array ว่าง)
//       setBooks(data.items || []);

//     } catch (err)
//     {
//       // หากเกิดข้อผิดพลาด, ให้เก็บข้อความของข้อผิดพลาดไว้ใน State
//       setError(err.message);
//     } finally {
//       // สิ้นสุดการโหลด ไม่ว่าจะสำเร็จหรือเกิดข้อผิดพลาด
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <header>
//         <h1>Find a Book</h1>
//       </header>
//       <main>
//         {/* ฟอร์มสำหรับรับ input การค้นหา */}
//         <form onSubmit={handleSearch}>
//           <input
//             type="text"
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="e.g., react js"
//           />
//         </form>

//         {/* แสดงข้อความ "Loading..." ขณะกำลังโหลดข้อมูล */}
//         {loading && <p>Loading...</p>}
//         {/* แสดงข้อความ error หากเกิดข้อผิดพลาด */}
//         {error && <p>{error}</p>}

//         {/* แสดงรายการหนังสือที่ค้นหาเจอ */}
//         <ul>
//           {books.map((book) => (
//             <li key={book.id}>
//               {book.volumeInfo.title}
//             </li>
//           ))}
//         </ul>
//       </main>
//     </div>
//   );
// }


