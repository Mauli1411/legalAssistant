// import React, { useState, useEffect } from "react";
// import {
//   Calendar as CalendarIcon,
//   Clock,
//   MapPin,
//   PlusCircle,
//   X,
// } from "lucide-react";

// const LegalAssistantCalendar = () => {
//   const [meetings, setMeetings] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [newMeeting, setNewMeeting] = useState({
//     title: "",
//     startTime: "",
//     endTime: "",
//     location: "",
//     notes: "",
//   });

//   const token = localStorage.getItem("token");

//   // 🔹 Fetch all meetings
//   useEffect(() => {
//     const fetchMeetings = async () => {
//       try {
//         const res = await fetch("http://localhost:8080/api/meetings", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (res.ok) {
//           const data = await res.json();
//           setMeetings(data);
//         }
//       } catch (err) {
//         console.error("Error fetching meetings:", err);
//       }
//     };
//     fetchMeetings();
//   }, [token]);

//   // 🔹 Handle new meeting input
//   const handleChange = (e) => {
//     setNewMeeting({ ...newMeeting, [e.target.name]: e.target.value });
//   };

//   // 🔹 Handle add meeting
// //   const handleAddMeeting = async () => {
// //     if (!newMeeting.title || !newMeeting.startTime || !newMeeting.endTime) {
// //       alert("Please fill all required fields");
// //       return;
// //     }

// //     try {
// //       const res = await fetch("http://localhost:8080/api/meetings", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${token}`,
// //         },
// //         body: JSON.stringify(newMeeting),
// //       });
// //       if (res.ok) {
// //         const saved = await res.json();
// //         setMeetings((prev) => [...prev, saved]);
// //         setShowModal(false);
// //         setNewMeeting({
// //           title: "",
// //           startTime: "",
// //           endTime: "",
// //           location: "",
// //           notes: "",
// //         });
// //       } else {
// //         alert("Failed to save meeting.");
// //       }
// //     } catch (err) {
// //       console.error("Error adding meeting:", err);
// //     }
// //   };
//     const handleAddMeeting = async () => {
//   if (!newMeeting.title || !newMeeting.startTime || !newMeeting.endTime) {
//     alert("Please fill all required fields");
//     return;
//   }

//   const user = JSON.parse(localStorage.getItem("user"));
//   if (!user || !user.id) {
//     alert("User not found. Please log in again.");
//     return;
//   }

//   const meetingData = {
//     ...newMeeting,
//     organizerId: user.id, // ✅ Add logged-in lawyer's ID
//   };

//   try {
//     const res = await fetch("http://localhost:8080/api/meetings", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify(meetingData),
//     });

//     if (res.ok) {
//       const saved = await res.json();
//       setMeetings((prev) => [...prev, saved]);
//       setShowModal(false);
//       setNewMeeting({
//         title: "",
//         startTime: "",
//         endTime: "",
//         location: "",
//         notes: "",
//       });
//     } else {
//       const errorText = await res.text();
//       console.error("Failed to save meeting:", errorText);
//       alert("Failed to save meeting: " + errorText);
//     }
//   } catch (err) {
//     console.error("Error adding meeting:", err);
//     alert("Error adding meeting: " + err.message);
//   }
// };


//   return (
//     <div className="space-y-8">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-3xl font-bold text-slate-800 flex items-center">
//           <CalendarIcon className="w-8 h-8 mr-3 text-amber-600" /> Calendar &
//           Meetings
//         </h2>
//         <button
//           onClick={() => setShowModal(true)}
//           className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2"
//         >
//           <PlusCircle className="w-5 h-5" />
//           <span>Add New Meeting</span>
//         </button>
//       </div>

//       {/* Meetings List */}
//       <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//         {meetings.length > 0 ? (
//           meetings.map((m) => (
//             <div
//               key={m.id}
//               className="p-4 border border-slate-200 rounded-lg mb-4 hover:border-amber-300 transition-all"
//             >
//               <h3 className="text-xl font-semibold text-amber-700">
//                 {m.title}
//               </h3>
//               <div className="flex items-center text-slate-600 mt-1">
//                 <Clock className="w-4 h-4 mr-2 text-amber-600" />
//                 <span>
//                   {new Date(m.startTime).toLocaleString()} -{" "}
//                   {new Date(m.endTime).toLocaleString()}
//                 </span>
//               </div>
//               {m.location && (
//                 <div className="flex items-center text-slate-600 mt-1">
//                   <MapPin className="w-4 h-4 mr-2 text-amber-600" />
//                   <span>{m.location}</span>
//                 </div>
//               )}
//               {m.notes && (
//                 <p className="mt-2 text-slate-500 italic">{m.notes}</p>
//               )}
//             </div>
//           ))
//         ) : (
//           <p className="text-slate-600">No meetings scheduled yet.</p>
//         )}
//       </div>

//       {/* Add Meeting Modal */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//           <div className="bg-white rounded-xl shadow-xl p-8 w-[480px] relative">
//             <button
//               onClick={() => setShowModal(false)}
//               className="absolute top-3 right-3 text-slate-500 hover:text-slate-800"
//             >
//               <X className="w-5 h-5" />
//             </button>
//             <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
//               <PlusCircle className="w-6 h-6 mr-2 text-amber-600" /> Add New
//               Meeting
//             </h3>

//             <div className="space-y-4">
//               <div>
//                 <label className="block text-slate-700 mb-1 font-medium">
//                   Title
//                 </label>
//                 <input
//                   type="text"
//                   name="title"
//                   value={newMeeting.title}
//                   onChange={handleChange}
//                   className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
//                   placeholder="Meeting title"
//                 />
//               </div>

//               <div>
//                 <label className="block text-slate-700 mb-1 font-medium">
//                   Start Time
//                 </label>
//                 <input
//                   type="datetime-local"
//                   name="startTime"
//                   value={newMeeting.startTime}
//                   onChange={handleChange}
//                   className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-slate-700 mb-1 font-medium">
//                   End Time
//                 </label>
//                 <input
//                   type="datetime-local"
//                   name="endTime"
//                   value={newMeeting.endTime}
//                   onChange={handleChange}
//                   className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-slate-700 mb-1 font-medium">
//                   Location
//                 </label>
//                 <input
//                   type="text"
//                   name="location"
//                   value={newMeeting.location}
//                   onChange={handleChange}
//                   className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
//                   placeholder="Enter location"
//                 />
//               </div>

//               <div>
//                 <label className="block text-slate-700 mb-1 font-medium">
//                   Notes
//                 </label>
//                 <textarea
//                   name="notes"
//                   value={newMeeting.notes}
//                   onChange={handleChange}
//                   rows={3}
//                   className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
//                   placeholder="Additional details..."
//                 ></textarea>
//               </div>

//               <button
//                 onClick={handleAddMeeting}
//                 className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold transition"
//               >
//                 Save Meeting
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LegalAssistantCalendar;
// import React, { useState, useEffect } from "react";
// import {
//   Calendar as CalendarIcon,
//   Clock,
//   MapPin,
//   PlusCircle,
//   X,
// } from "lucide-react";

// const LegalAssistantCalendar = () => {
//   const [meetings, setMeetings] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [newMeeting, setNewMeeting] = useState({
//     title: "",
//     startTime: "",
//     endTime: "",
//     location: "",
//     notes: "",
//   });

//   const token = localStorage.getItem("token");
//   const email = localStorage.getItem("email"); // ✅ logged-in lawyer email

//   // 🔹 Fetch meetings for this user only
//   useEffect(() => {
//     const fetchMeetings = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost:8080/api/meetings/user?email=${email}`,
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );

//         if (res.ok) {
//           const data = await res.json();
//           setMeetings(data);
//         } else {
//           console.error("Failed to fetch meetings:", res.statusText);
//         }
//       } catch (err) {
//         console.error("Error fetching meetings:", err);
//       }
//     };
//     if (email) fetchMeetings();
//   }, [email, token]);

//   // 🔹 Handle input changes
//   const handleChange = (e) => {
//     setNewMeeting({ ...newMeeting, [e.target.name]: e.target.value });
//   };

//   // 🔹 Handle adding a new meeting
//   const handleAddMeeting = async () => {
//     if (!newMeeting.title || !newMeeting.startTime || !newMeeting.endTime) {
//       alert("Please fill all required fields");
//       return;
//     }

//     const meetingData = {
//       ...newMeeting,
//       organizerEmail: email, // ✅ use email instead of ID
//     };

//     try {
//       const res = await fetch("http://localhost:8080/api/meetings", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(meetingData),
//       });

//       if (res.ok) {
//         const saved = await res.json();
//         setMeetings((prev) => [...prev, saved]);
//         setShowModal(false);
//         setNewMeeting({
//           title: "",
//           startTime: "",
//           endTime: "",
//           location: "",
//           notes: "",
//         });
//       } else {
//         const errorText = await res.text();
//         console.error("Failed to save meeting:", errorText);
//         alert("Failed to save meeting: " + errorText);
//       }
//     } catch (err) {
//       console.error("Error adding meeting:", err);
//       alert("Error adding meeting: " + err.message);
//     }
//   };

//   return (
//     <div className="space-y-8">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-3xl font-bold text-slate-800 flex items-center">
//           <CalendarIcon className="w-8 h-8 mr-3 text-amber-600" /> Calendar &
//           Meetings
//         </h2>
//         <button
//           onClick={() => setShowModal(true)}
//           className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2"
//         >
//           <PlusCircle className="w-5 h-5" />
//           <span>Add New Meeting</span>
//         </button>
//       </div>

//       {/* Meetings List */}
//       <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//         {meetings.length > 0 ? (
//           meetings.map((m) => (
//             <div
//               key={m.id}
//               className="p-4 border border-slate-200 rounded-lg mb-4 hover:border-amber-300 transition-all"
//             >
//               <h3 className="text-xl font-semibold text-amber-700">
//                 {m.title}
//               </h3>
//               <div className="flex items-center text-slate-600 mt-1">
//                 <Clock className="w-4 h-4 mr-2 text-amber-600" />
//                 <span>
//                   {new Date(m.startTime).toLocaleString()} -{" "}
//                   {new Date(m.endTime).toLocaleString()}
//                 </span>
//               </div>
//               {m.location && (
//                 <div className="flex items-center text-slate-600 mt-1">
//                   <MapPin className="w-4 h-4 mr-2 text-amber-600" />
//                   <span>{m.location}</span>
//                 </div>
//               )}
//               {m.notes && (
//                 <p className="mt-2 text-slate-500 italic">{m.notes}</p>
//               )}
//             </div>
//           ))
//         ) : (
//           <p className="text-slate-600">No meetings scheduled yet.</p>
//         )}
//       </div>

//       {/* Add Meeting Modal */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//           <div className="bg-white rounded-xl shadow-xl p-8 w-[480px] relative">
//             <button
//               onClick={() => setShowModal(false)}
//               className="absolute top-3 right-3 text-slate-500 hover:text-slate-800"
//             >
//               <X className="w-5 h-5" />
//             </button>
//             <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
//               <PlusCircle className="w-6 h-6 mr-2 text-amber-600" /> Add New
//               Meeting
//             </h3>

//             <div className="space-y-4">
//               <div>
//                 <label className="block text-slate-700 mb-1 font-medium">
//                   Title
//                 </label>
//                 <input
//                   type="text"
//                   name="title"
//                   value={newMeeting.title}
//                   onChange={handleChange}
//                   className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
//                   placeholder="Meeting title"
//                 />
//               </div>

//               <div>
//                 <label className="block text-slate-700 mb-1 font-medium">
//                   Start Time
//                 </label>
//                 <input
//                   type="datetime-local"
//                   name="startTime"
//                   value={newMeeting.startTime}
//                   onChange={handleChange}
//                   className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-slate-700 mb-1 font-medium">
//                   End Time
//                 </label>
//                 <input
//                   type="datetime-local"
//                   name="endTime"
//                   value={newMeeting.endTime}
//                   onChange={handleChange}
//                   className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-slate-700 mb-1 font-medium">
//                   Location
//                 </label>
//                 <input
//                   type="text"
//                   name="location"
//                   value={newMeeting.location}
//                   onChange={handleChange}
//                   className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
//                   placeholder="Enter location"
//                 />
//               </div>

//               <div>
//                 <label className="block text-slate-700 mb-1 font-medium">
//                   Notes
//                 </label>
//                 <textarea
//                   name="notes"
//                   value={newMeeting.notes}
//                   onChange={handleChange}
//                   rows={3}
//                   className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
//                   placeholder="Additional details..."
//                 ></textarea>
//               </div>

//               <button
//                 onClick={handleAddMeeting}
//                 className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold transition"
//               >
//                 Save Meeting
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LegalAssistantCalendar;

import React, { useState, useEffect } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  PlusCircle,
  X,
  CheckCircle,
  Filter,
} from "lucide-react";

const LegalAssistantCalendar = () => {
  const [meetings, setMeetings] = useState([]);
  const [filteredMeetings, setFilteredMeetings] = useState([]);
  const [filterType, setFilterType] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [newMeeting, setNewMeeting] = useState({
    title: "",
    startTime: "",
    endTime: "",
    location: "",
    notes: "",
  });

  const token = localStorage.getItem("token");
  const email = localStorage.getItem("email");

  // 🔹 Fetch meetings for this user
  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const res = await fetch(
          `http://localhost:8080/api/meetings/user?email=${email}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (res.ok) {
          const data = await res.json();
          setMeetings(data);
          setFilteredMeetings(data);
        } else {
          console.error("Failed to fetch meetings:", res.statusText);
        }
      } catch (err) {
        console.error("Error fetching meetings:", err);
      }
    };
    if (email) fetchMeetings();
  }, [email, token]);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setNewMeeting({ ...newMeeting, [e.target.name]: e.target.value });
  };

  // 🔹 Add a new meeting
  const handleAddMeeting = async () => {
    if (!newMeeting.title || !newMeeting.startTime || !newMeeting.endTime) {
      alert("Please fill all required fields");
      return;
    }

    const meetingData = { ...newMeeting, organizerEmail: email };
    try {
      const res = await fetch("http://localhost:8080/api/meetings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(meetingData),
      });

      if (res.ok) {
        const saved = await res.json();
        setMeetings((prev) => [...prev, saved]);
        setFilteredMeetings((prev) => [...prev, saved]);
        setShowModal(false);
        setNewMeeting({
          title: "",
          startTime: "",
          endTime: "",
          location: "",
          notes: "",
        });
      } else {
        const errorText = await res.text();
        alert("Failed to save meeting: " + errorText);
      }
    } catch (err) {
      alert("Error adding meeting: " + err.message);
    }
  };

  // 🔹 Mark meeting as done (delete)
  const handleMarkDone = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/api/meetings/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setMeetings((prev) => prev.filter((m) => m.id !== id));
        setFilteredMeetings((prev) => prev.filter((m) => m.id !== id));
      } else {
        alert("Failed to delete meeting");
      }
    } catch (err) {
      console.error("Error deleting meeting:", err);
    }
  };

  // 🔹 Filter meetings (Today / Week / Month / All)
  const filterMeetings = (type) => {
    setFilterType(type);
    const now = new Date();
    let filtered = [];

    if (type === "today") {
      filtered = meetings.filter(
        (m) =>
          new Date(m.startTime).toDateString() === now.toDateString()
      );
    } else if (type === "week") {
      const startOfWeek = new Date(now);
      startOfWeek.setDate(now.getDate() - now.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 7);
      filtered = meetings.filter((m) => {
        const date = new Date(m.startTime);
        return date >= startOfWeek && date <= endOfWeek;
      });
    } else if (type === "month") {
      filtered = meetings.filter(
        (m) =>
          new Date(m.startTime).getMonth() === now.getMonth() &&
          new Date(m.startTime).getFullYear() === now.getFullYear()
      );
    } else {
      filtered = meetings;
    }

    setFilteredMeetings(filtered);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center">
          <CalendarIcon className="w-8 h-8 mr-3 text-amber-600" /> Calendar & Meetings
        </h2>
        <div className="flex items-center space-x-3">
          <select
            value={filterType}
            onChange={(e) => filterMeetings(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
          >
            <option value="all">All</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>

          <button
            onClick={() => setShowModal(true)}
            className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Add New Meeting</span>
          </button>
        </div>
      </div>

      {/* Meetings List */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
        {filteredMeetings.length > 0 ? (
          filteredMeetings.map((m) => (
            <div
              key={m.id}
              className="p-4 border border-slate-200 rounded-lg mb-4 hover:border-amber-300 transition-all"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-amber-700">
                  {m.title}
                </h3>
                <button
                  onClick={() => handleMarkDone(m.id)}
                  className="flex items-center bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm"
                >
                  <CheckCircle className="w-4 h-4 mr-1" /> Mark Done
                </button>
              </div>

              <div className="flex items-center text-slate-600 mt-1">
                <Clock className="w-4 h-4 mr-2 text-amber-600" />
                <span>
                  {new Date(m.startTime).toLocaleString()} -{" "}
                  {new Date(m.endTime).toLocaleString()}
                </span>
              </div>

              {m.location && (
                <div className="flex items-center text-slate-600 mt-1">
                  <MapPin className="w-4 h-4 mr-2 text-amber-600" />
                  <span>{m.location}</span>
                </div>
              )}

              {m.notes && (
                <p className="mt-2 text-slate-500 italic">{m.notes}</p>
              )}
            </div>
          ))
        ) : (
          <p className="text-slate-600">No meetings scheduled.</p>
        )}
      </div>

      {/* Add Meeting Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-[480px] relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-slate-500 hover:text-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
              <PlusCircle className="w-6 h-6 mr-2 text-amber-600" /> Add New Meeting
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-slate-700 mb-1 font-medium">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={newMeeting.title}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
                  placeholder="Meeting title"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1 font-medium">
                  Start Time
                </label>
                <input
                  type="datetime-local"
                  name="startTime"
                  value={newMeeting.startTime}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1 font-medium">
                  End Time
                </label>
                <input
                  type="datetime-local"
                  name="endTime"
                  value={newMeeting.endTime}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1 font-medium">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={newMeeting.location}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
                  placeholder="Enter location"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1 font-medium">
                  Notes
                </label>
                <textarea
                  name="notes"
                  value={newMeeting.notes}
                  onChange={handleChange}
                  rows={3}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500"
                  placeholder="Additional details..."
                ></textarea>
              </div>

              <button
                onClick={handleAddMeeting}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold transition"
              >
                Save Meeting
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LegalAssistantCalendar;
