//src/components/LegalAIAssistant.jsx
// import React, { useState, useEffect } from "react";

// import { useNavigate } from "react-router-dom";

// import { Scale, MessageSquare, Calendar, Bell, FileText, Search, Clock, User, Briefcase, Shield, Gavel, PlusCircle, Send, Paperclip, Home, BarChart3, Settings, LogOut, ChevronRight, AlertCircle } from 'lucide-react';

// const LegalAIAssistant = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);

// useEffect(() => {
//   const fetchUser = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) return;

//       const res = await fetch("http://localhost:8080/api/users/me", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (res.ok) {
//         const data = await res.json();
//         setUser(data);
//       }
//     } catch (err) {
//       console.error("Error fetching user:", err);
//     }
//   };

//   fetchUser();
// }, []);

// const handleLogout = () => {
//   localStorage.removeItem("token");
//   localStorage.removeItem("user");
//   navigate("/"); // takes you back to login/signup
// };


//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [chatMessages, setChatMessages] = useState([
//     { role: 'assistant', content: 'Hello! I\'m your Legal AI Assistant. I can help you analyze documents, research case law, draft legal documents, and answer complex legal questions. How can I assist you today?' }
//   ]);
//   const [inputMessage, setInputMessage] = useState('');

//   const cases = [
//     { id: 1, title: 'Johnson v. Tech Corp', type: 'Corporate Law', status: 'Active', priority: 'High', nextHearing: '2025-11-05', progress: 65 },
//     { id: 2, title: 'Estate of Williams', type: 'Estate Planning', status: 'Active', priority: 'Medium', nextHearing: '2025-11-12', progress: 40 },
//     { id: 3, title: 'Smith Acquisition Deal', type: 'M&A', status: 'Review', priority: 'High', nextHearing: '2025-11-08', progress: 80 },
//   ];

//   const upcomingSchedule = [
//     { time: '09:00 AM', title: 'Client Meeting - Johnson Case', type: 'meeting', location: 'Conference Room A' },
//     { time: '11:30 AM', title: 'Court Hearing - Estate Matter', type: 'hearing', location: 'District Court, Room 304' },
//     { time: '02:00 PM', title: 'Document Review Session', type: 'task', location: 'Office' },
//     { time: '04:00 PM', title: 'Conference Call - M&A Deal', type: 'call', location: 'Virtual' },
//   ];

//   const notifications = [
//     { id: 1, text: 'New document uploaded for Johnson v. Tech Corp', time: '10 mins ago', unread: true },
//     { id: 2, text: 'Court date confirmed for Estate of Williams', time: '1 hour ago', unread: true },
//     { id: 3, text: 'AI Analysis complete for Contract Review', time: '2 hours ago', unread: false },
//   ];

//   const documents = [
//     { id: 1, name: 'Contract Agreement - Johnson.pdf', case: 'Johnson v. Tech Corp', uploadDate: '2025-10-28', size: '2.4 MB' },
//     { id: 2, name: 'Estate Plan Draft.docx', case: 'Estate of Williams', uploadDate: '2025-10-27', size: '1.1 MB' },
//     { id: 3, name: 'Due Diligence Report.pdf', case: 'Smith Acquisition', uploadDate: '2025-10-29', size: '5.8 MB' },
//   ];

//   // const handleSendMessage = () => {
//   //   if (inputMessage.trim()) {
//   //     setChatMessages([...chatMessages, 
//   //       { role: 'user', content: inputMessage },
//   //       { role: 'assistant', content: 'I\'m analyzing your query. Based on the legal context provided, I recommend reviewing the relevant statutes and case precedents. Would you like me to perform a detailed document analysis or search for similar case law?' }
//   //     ]);
//   //     setInputMessage('');
//   //   }
//   // };
//   const handleSendMessage = async () => {
//   if (!inputMessage.trim()) return;

//   const userMessage = { role: 'user', content: inputMessage };
//   setChatMessages((prev) => [...prev, userMessage]);
//   setInputMessage('');

//   try {
//     const response = await fetch("http://localhost:8080/api/ai/query", {

//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ query: inputMessage }),
//     });

//     const data = await response.text();

//     const aiMessage = { role: 'assistant', content: data };
//     setChatMessages((prev) => [...prev, aiMessage]);
//   } catch (error) {
//     console.error('Error:', error);
//     setChatMessages((prev) => [
//       ...prev,
//       { role: 'assistant', content: '⚠️ Unable to connect to LegalAI backend.' },
//     ]);
//   }
// };


//   const Sidebar = () => (
//     <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white h-screen fixed left-0 top-0 shadow-2xl border-r border-amber-900/20">
//       <div className="p-6 border-b border-amber-900/30">
//         <div className="flex items-center space-x-3">
//           <div className="bg-amber-600 p-2 rounded-lg">
//             <Scale className="w-8 h-8 text-white" />
//           </div>
//           <div>
//             <h1 className="text-xl font-bold text-amber-500">LegalAI Pro</h1>
//             <p className="text-xs text-slate-400">Legal Intelligence Platform</p>
//           </div>
//         </div>
//       </div>
      
//       <nav className="p-4 space-y-2">
//         {[
//           { id: 'dashboard', icon: Home, label: 'Dashboard' },
//           { id: 'chat', icon: MessageSquare, label: 'AI Assistant' },
//           { id: 'cases', icon: Briefcase, label: 'Cases' },
//           { id: 'calendar', icon: Calendar, label: 'Calendar' },
//           { id: 'documents', icon: FileText, label: 'Documents' },
//           { id: 'analytics', icon: BarChart3, label: 'Analytics' },
//         ].map((item) => (
//           <button
//             key={item.id}
//             onClick={() => setActiveTab(item.id)}
//             className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
//               activeTab === item.id 
//                 ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/50' 
//                 : 'text-slate-300 hover:bg-slate-700 hover:text-white'
//             }`}
//           >
//             <item.icon className="w-5 h-5" />
//             <span className="font-medium">{item.label}</span>
//           </button>
//         ))}
//       </nav>

//       <div className="absolute bottom-0 w-64 p-4 border-t border-amber-900/30">
//         <div className="flex items-center space-x-3 mb-4 p-3 bg-slate-700/50 rounded-lg">
//           <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-700 rounded-full flex items-center justify-center">
//             <User className="w-6 h-6 text-white" />
//           </div>
//           <div>
//            <p className="text-lg font-semibold">
//   {user ? user.name : "Loading..."}
// </p>

//           </div>
//         </div>
//         <button
//   onClick={handleLogout}
//   className="w-full flex items-center space-x-2 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-all"
// >
//   <LogOut className="w-4 h-4" />
//   <span className="text-sm">Logout</span>
// </button>

//       </div>
//     </div>
//   );

//   const Dashboard = () => (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h2 className="text-3xl font-bold text-slate-800 flex items-center">
//             <Gavel className="w-8 h-8 mr-3 text-amber-600" />
//             Dashboard Overview
//           </h2>
//           <p className="text-slate-600 mt-1">Welcome back, here's what's happening today</p>
//         </div>
//         <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-lg transition-all">
//           <PlusCircle className="w-5 h-5" />
//           <span>New Case</span>
//         </button>
//       </div>

//       <div className="grid grid-cols-4 gap-6">
//         {[{ label: 'Active Cases', value: '24', icon: Briefcase },{ label: 'Hearings Today', value: '3', icon: Gavel },{ label: 'Documents', value: '148', icon: FileText },{ label: 'Success Rate', value: '94%', icon: Shield }].map((stat, idx) => (
//           <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 hover:shadow-xl transition-all">
//             <div className="flex items-center justify-between mb-3">
//               <stat.icon className="w-10 h-10 text-amber-600" />
//               <span className="text-xs text-slate-500">—</span>
//             </div>
//             <h3 className="text-3xl font-bold text-slate-800">{stat.value}</h3>
//             <p className="text-slate-600 text-sm mt-1">{stat.label}</p>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-3 gap-6">
//         <div className="col-span-2 bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-xl font-bold text-slate-800 flex items-center">
//               <Briefcase className="w-6 h-6 mr-2 text-amber-600" />
//               Active Cases
//             </h3>
//             <button className="text-amber-600 hover:text-amber-700 text-sm font-medium">View All</button>
//           </div>
//           <div className="space-y-4">
//             {cases.map((case_) => (
//               <div key={case_.id} className="p-4 border border-slate-200 rounded-lg hover:border-amber-300 hover:shadow-md transition-all cursor-pointer">
//                 <div className="flex justify-between items-start mb-3">
//                   <div>
//                     <h4 className="font-semibold text-slate-800">{case_.title}</h4>
//                     <p className="text-sm text-slate-600">{case_.type}</p>
//                   </div>
//                   <span className={`px-3 py-1 rounded-full text-xs font-semibold ${case_.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
//                     {case_.priority}
//                   </span>
//                 </div>
//                 <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
//                   <span className="flex items-center"><Clock className="w-4 h-4 mr-1" />Next: {case_.nextHearing}</span>
//                   <span>{case_.progress}% Complete</span>
//                 </div>
//                 <div className="w-full bg-slate-200 rounded-full h-2">
//                   <div className="bg-amber-600 h-2 rounded-full" style={{width: `${case_.progress}%`}}></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//           <h3 className="text-xl font-bold text-slate-800 flex items-center mb-6">
//             <Calendar className="w-6 h-6 mr-2 text-amber-600" />
//             Today's Schedule
//           </h3>
//           <div className="space-y-4">
//             {upcomingSchedule.map((event, idx) => (
//               <div key={idx} className="border-l-4 border-amber-600 pl-4 py-2 hover:bg-slate-50 transition-all">
//                 <div className="flex items-center justify-between mb-1">
//                   <span className="font-semibold text-slate-800 text-sm">{event.time}</span>
//                   <span className={`w-2 h-2 rounded-full ${event.type === 'hearing' ? 'bg-red-500' : 'bg-blue-500'}`}></span>
//                 </div>
//                 <p className="text-sm text-slate-700 font-medium">{event.title}</p>
//                 <p className="text-xs text-slate-500 mt-1">{event.location}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-xl shadow-lg p-6 text-white">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-4">
//             <div className="bg-white/20 p-3 rounded-lg">
//               <AlertCircle className="w-8 h-8" />
//             </div>
//             <div>
//               <h3 className="text-xl font-bold">Notifications & Alerts</h3>
//               <p className="text-amber-100">You have {notifications.filter(n => n.unread).length} unread notifications</p>
//             </div>
//           </div>
//           <button className="bg-white text-amber-600 px-4 py-2 rounded-lg hover:bg-amber-50 transition-all font-medium">
//             View All
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   const ChatInterface = () => (
//     <div className="bg-white rounded-xl shadow-lg border border-slate-200 h-[calc(100vh-12rem)] flex flex-col">
//       <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-6 rounded-t-xl">
//         <h2 className="text-2xl font-bold text-white flex items-center">
//           <MessageSquare className="w-7 h-7 mr-3" />
//           Legal AI Assistant
//         </h2>
//         <p className="text-amber-100 mt-1">Ask questions, analyze documents, research case law</p>
//       </div>
      
//       <div className="flex-1 overflow-y-auto p-6 space-y-4">
//         {chatMessages.map((msg, idx) => (
//           <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
//             <div className={`max-w-3xl ${msg.role === 'user' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-800'} rounded-lg p-4 shadow-md`}>
//               {msg.role === 'assistant' && (
//                 <div className="flex items-center mb-2">
//                   <Scale className="w-5 h-5 mr-2 text-amber-600" />
//                   <span className="font-semibold text-sm">Legal AI</span>
//                 </div>
//               )}
//               <p className="text-sm leading-relaxed">{msg.content}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="border-t border-slate-200 p-4 bg-slate-50">
//         <div className="flex space-x-2">
//           <button className="p-3 hover:bg-slate-200 rounded-lg transition-all">
//             <Paperclip className="w-5 h-5 text-slate-600" />
//           </button>
//           <input
//   type="text"
//   value={inputMessage}
//   onChange={(e) => setInputMessage(e.target.value)}
//   onKeyDown={(e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       handleSendMessage();
//     }
//   }}
//   placeholder="Ask about legal matters, analyze documents, research case law..."
//   className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
//   autoFocus
// />

//           <button 
//             onClick={handleSendMessage}
//             className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-all shadow-md"
//           >
//             <Send className="w-5 h-5" />
//           </button>
//         </div>
//         <p className="text-xs text-slate-500 mt-2 text-center">AI-powered legal assistance - Always verify with licensed attorneys</p>
//       </div>
//     </div>
//   );

//   const DocumentsView = () => (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-3xl font-bold text-slate-800 flex items-center">
//           <FileText className="w-8 h-8 mr-3 text-amber-600" />
//           Document Management
//         </h2>
//         <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-lg transition-all">
//           <PlusCircle className="w-5 h-5" />
//           <span>Upload Document</span>
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//         <div className="mb-6">
//           <div className="relative">
//             <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
//             <input
//               type="text"
//               placeholder="Search documents..."
//               className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
//             />
//           </div>
//         </div>

//         <div className="space-y-3">
//           {documents.map((doc) => (
//             <div key={doc.id} className="p-4 border border-slate-200 rounded-lg hover:border-amber-300 hover:shadow-md transition-all cursor-pointer">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-4">
//                   <div className="bg-amber-100 p-3 rounded-lg">
//                     <FileText className="w-6 h-6 text-amber-600" />
//                   </div>
//                   <div>
//                     <h4 className="font-semibold text-slate-800">{doc.name}</h4>
//                     <p className="text-sm text-slate-600">Case: {doc.case}</p>
//                     <p className="text-xs text-slate-500 mt-1">Uploaded: {doc.uploadDate} • {doc.size}</p>
//                   </div>
//                 </div>
//                 <button className="text-amber-600 hover:text-amber-700 font-medium text-sm">
//                   View <ChevronRight className="w-4 h-4 inline" />
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
   
//   return (
//     <div className="bg-slate-50 min-h-screen">
//       <Sidebar />
//       <div className="ml-64 p-8">
//         <div className="mb-6 flex justify-between items-center">
//           <div className="text-sm text-slate-600">
//             Thursday, October 30, 2025
//           </div>
//           <div className="flex items-center space-x-4">
//             <button className="relative p-2 hover:bg-slate-200 rounded-lg transition-all">
//               <Bell className="w-6 h-6 text-slate-600" />
//               <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//             </button>
//             <button className="p-2 hover:bg-slate-200 rounded-lg transition-all">
//               <Settings className="w-6 h-6 text-slate-600" />
//             </button>
//           </div>
//         </div>

//         {activeTab === 'dashboard' && <Dashboard />}
//         {activeTab === 'chat' && <ChatInterface />}
//         {activeTab === 'documents' && <DocumentsView />}
//       </div>
//     </div>
//   );
// };

// export default LegalAIAssistant;



// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";


// // import React, { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// import {
//   Scale, MessageSquare, Calendar, Bell, FileText, Search, Clock, User,
//   Briefcase, Shield, Gavel, PlusCircle, Send, Paperclip, Home,
//   BarChart3, Settings, LogOut, ChevronRight, AlertCircle
// } from "lucide-react";

// const LegalAIAssistant = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [chatMessages, setChatMessages] = useState([
//     { role: "assistant", content: "Hello! I’m your Legal AI Assistant. How can I assist you today?" }
//   ]);
//   const [inputMessage, setInputMessage] = useState("");
//   const [cases, setCases] = useState([]);
//   const [documents, setDocuments] = useState([]);
//   const [schedules, setSchedules] = useState([]);

//   // 🔹 FETCH USER DETAILS
//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;

//         const res = await fetch("http://localhost:8080/api/users/me", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (res.ok) {
//           const data = await res.json();
//           setUser(data);
//         }
//       } catch (err) {
//         console.error("Error fetching user:", err);
//       }
//     };
//     fetchUser();
//   }, []);

//   // 🔹 FETCH CASES, DOCUMENTS, MEETINGS FROM BACKEND
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return;

//     const fetchData = async () => {
//       try {
//         const [casesRes, docsRes, scheduleRes] = await Promise.all([
//           fetch("http://localhost:8080/api/cases", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           fetch("http://localhost:8080/api/documents", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           fetch("http://localhost:8080/api/meetings", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//         ]);

//         if (casesRes.ok) setCases(await casesRes.json());
//         if (docsRes.ok) setDocuments(await docsRes.json());
//         if (scheduleRes.ok) setSchedules(await scheduleRes.json());
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };
//     fetchData();
//   }, []);

//   // 🔹 LOGOUT HANDLER
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   // 🔹 AI CHAT
//   const handleSendMessage = async () => {
//     if (!inputMessage.trim()) return;
//     const userMessage = { role: "user", content: inputMessage };
//     setChatMessages((prev) => [...prev, userMessage]);
//     setInputMessage("");

//     try {
//       const response = await fetch("http://localhost:8080/api/ai/query", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ query: inputMessage }),
//       });
//       const data = await response.text();
//       const aiMessage = { role: "assistant", content: data };
//       setChatMessages((prev) => [...prev, aiMessage]);
//     } catch (error) {
//       console.error("Error:", error);
//       setChatMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: "⚠️ Unable to connect to LegalAI backend." },
//       ]);
//     }
//   };

//   // 🔹 HANDLE DOCUMENT UPLOAD
//   const handleDocumentUpload = async (event) => {
//     const file = event.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("file", file);
//     const token = localStorage.getItem("token");

//     try {
//       const res = await fetch("http://localhost:8080/api/documents/upload", {
//         method: "POST",
//         headers: { Authorization: `Bearer ${token}` },
//         body: formData,
//       });
//       if (res.ok) {
//         alert("Document uploaded successfully!");
//         const newDoc = await res.json();
//         setDocuments((prev) => [...prev, newDoc]);
//       } else {
//         alert("Upload failed!");
//       }
//     } catch (error) {
//       console.error("Error uploading document:", error);
//     }
//   };

//   // 🔹 ADD CASE HANDLER
//   const handleAddCase = async () => {
//     const title = prompt("Enter case title:");
//     const type = prompt("Enter case type:");
//     if (!title || !type) return;

//     const token = localStorage.getItem("token");
//     try {
//       const res = await fetch("http://localhost:8080/api/cases", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ title, type }),
//       });
//       if (res.ok) {
//         const newCase = await res.json();
//         setCases((prev) => [...prev, newCase]);
//       }
//     } catch (error) {
//       console.error("Error adding case:", error);
//     }
//   };

//   // 🔹 SIDEBAR
//   const Sidebar = () => (
//     <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white h-screen fixed left-0 top-0 shadow-2xl">
//       <div className="p-6 border-b border-amber-900/30">
//         <div className="flex items-center space-x-3">
//           <div className="bg-amber-600 p-2 rounded-lg"><Scale className="w-8 h-8 text-white" /></div>
//           <div>
//             <h1 className="text-xl font-bold text-amber-500">LegalAI Pro</h1>
//             <p className="text-xs text-slate-400">Legal Intelligence Platform</p>
//           </div>
//         </div>
//       </div>

//       <nav className="p-4 space-y-2">
//         {[
//           { id: "dashboard", icon: Home, label: "Dashboard" },
//           { id: "chat", icon: MessageSquare, label: "AI Assistant" },
//           { id: "cases", icon: Briefcase, label: "Cases" },
//           { id: "calendar", icon: Calendar, label: "Calendar" },
//           { id: "documents", icon: FileText, label: "Documents" },
//         ].map((item) => (
//           <button
//             key={item.id}
//             onClick={() => setActiveTab(item.id)}
       

//             className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
//               activeTab === item.id
//                 ? "bg-amber-600 text-white"
//                 : "text-slate-300 hover:bg-slate-700 hover:text-white"
//             }`}
//           >
//             <item.icon className="w-5 h-5" />
//             <span className="font-medium">{item.label}</span>
//           </button>
//         ))}
//       </nav>

//       <div className="absolute bottom-0 w-64 p-4 border-t border-amber-900/30">
//         <div className="flex items-center space-x-3 mb-4 p-3 bg-slate-700/50 rounded-lg">
//           <User className="w-6 h-6 text-white" />
//           <p className="text-lg font-semibold">{user ? user.name : "Loading..."}</p>
//         </div>
//         <button
//           onClick={handleLogout}
//           className="w-full flex items-center space-x-2 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-all"
//         >
//           <LogOut className="w-4 h-4" />
//           <span className="text-sm">Logout</span>
//         </button>
//       </div>
//     </div>
//   );

//   // 🔹 DOCUMENTS VIEW
//   const DocumentsView = () => (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-3xl font-bold text-slate-800 flex items-center">
//           <FileText className="w-8 h-8 mr-3 text-amber-600" /> Document Management
//         </h2>
//         <label className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 cursor-pointer">
//           <PlusCircle className="w-5 h-5" />
//           <span>Upload Document</span>
//           <input type="file" className="hidden" onChange={handleDocumentUpload} />
//         </label>
//       </div>

//       <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//         {documents.map((doc) => (
//           <div key={doc.id} className="p-4 border border-slate-200 rounded-lg hover:border-amber-300">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center space-x-4">
//                 <FileText className="w-6 h-6 text-amber-600" />
//                 <div>
//                   <h4 className="font-semibold">{doc.name}</h4>
//                   <p className="text-sm text-slate-600">Uploaded: {doc.uploadDate}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   return (
//     <div className="bg-slate-50 min-h-screen">
//       <Sidebar />
//       <div className="ml-64 p-8">
//         {activeTab === "dashboard" && <div>Dashboard</div>}
//         {activeTab === "chat" && (
//           <div className="bg-white p-6 rounded-lg shadow-lg">
//             <div className="overflow-y-auto h-[500px] space-y-4">
//               {chatMessages.map((m, i) => (
//                 <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
//                   <p
//                     className={`inline-block px-4 py-2 rounded-lg ${
//                       m.role === "user" ? "bg-amber-600 text-white" : "bg-slate-100"
//                     }`}
//                   >
//                     {m.content}
//                   </p>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-4 flex">
//               <input
//                 value={inputMessage}
//                 onChange={(e) => setInputMessage(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
//                 className="flex-1 border border-slate-300 rounded-lg px-3 py-2"
//                 placeholder="Ask something..."
//               />
//               <button
//                 onClick={handleSendMessage}
//                 className="ml-2 bg-amber-600 text-white px-4 py-2 rounded-lg"
//               >
//                 Send
//               </button>
//             </div>
//           </div>
//         )}
//         {activeTab === "documents" && <DocumentsView />}
//        {activeTab === "cases" && (
//   <div>
//     <div className="flex justify-between items-center mb-6">
//       <h2 className="text-3xl font-bold text-slate-800 flex items-center">
//         <Briefcase className="w-8 h-8 mr-3 text-amber-600" /> Case Management
//       </h2>
//       <button
//         onClick={() => navigate("/cases/new")}
//         className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2"
//       >
//         <PlusCircle className="w-5 h-5" />
//         <span>Add New Case</span>
//       </button>
//     </div>

//     <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//       {cases.length > 0 ? (
//         cases.map((caseItem) => (
//           <div
//             key={caseItem.id}
//             className="p-4 border border-slate-200 rounded-lg mb-4 hover:border-amber-300 transition-all"
//           >
//             <h3 className="text-xl font-semibold text-amber-700">{caseItem.title}</h3>
//             <p className="text-slate-600">Type: {caseItem.type}</p>
//             <p className="text-slate-500 text-sm">
//               Assigned Lawyer: {caseItem.assignedLawyer?.name || "N/A"}
//             </p>
//             <p className="text-slate-500 text-sm">Status: {caseItem.status || "Pending"}</p>
//           </div>
//         ))
//       ) : (
//         <p className="text-slate-600">No cases found.</p>
//       )}
//     </div>
//   </div>
// )}


//       </div>
//     </div>
//   );
// };

// export default LegalAIAssistant;


// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Scale, MessageSquare, Calendar, FileText, Search, Clock, User,
//   Briefcase, Plus, PlusCircle, Filter, ChevronDown, Eye, Edit, Trash2, XCircle, LogOut, Home
// } from "lucide-react";

// const LegalAIAssistant = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [activeTab, setActiveTab] = useState("dashboard");

//   // --- AI Chat States ---
//   const [chatMessages, setChatMessages] = useState([
//     { role: "assistant", content: "Hello! I’m your Legal AI Assistant. How can I assist you today?" }
//   ]);
//   const [inputMessage, setInputMessage] = useState("");

//   // --- Data States ---
//   const [cases, setCases] = useState([]);
//   const [documents, setDocuments] = useState([]);
//   const [schedules, setSchedules] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // --- Case Filters ---
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterStatus, setFilterStatus] = useState("all");
//   const [filterPriority, setFilterPriority] = useState("all");
//   const [sortBy, setSortBy] = useState("date");
//   const [showFilters, setShowFilters] = useState(false);
//   const [selectedCase, setSelectedCase] = useState(null);

//   // --- Fetch User ---
//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;
//         const res = await fetch("http://localhost:8080/api/users/me", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (res.ok) {
//           const data = await res.json();
//           setUser(data);
//         }
//       } catch (err) {
//         console.error("Error fetching user:", err);
//       }
//     };
//     fetchUser();
//   }, []);

//   // --- Fetch Data ---
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const lawyerId = localStorage.getItem("lawyerId");
//         const [casesRes, docsRes, scheduleRes] = await Promise.all([
//           fetch(`http://localhost:8080/api/cases/lawyer/${lawyerId}`),
//           fetch("http://localhost:8080/api/documents"),
//           fetch("http://localhost:8080/api/meetings"),
//         ]);
//         if (casesRes.ok) setCases(await casesRes.json());
//         if (docsRes.ok) setDocuments(await docsRes.json());
//         if (scheduleRes.ok) setSchedules(await scheduleRes.json());
//       } catch (error) {
//         console.error("Error fetching:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   // --- Logout ---
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   // --- AI Chat Send ---
//   const handleSendMessage = async () => {
//     if (!inputMessage.trim()) return;
//     const userMessage = { role: "user", content: inputMessage };
//     setChatMessages((prev) => [...prev, userMessage]);
//     setInputMessage("");

//     try {
//       const response = await fetch("http://localhost:8080/api/ai/query", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ query: inputMessage }),
//       });
//       const data = await response.text();
//       const aiMessage = { role: "assistant", content: data };
//       setChatMessages((prev) => [...prev, aiMessage]);
//     } catch (error) {
//       console.error("Error:", error);
//       setChatMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: "⚠️ Unable to connect to LegalAI backend." },
//       ]);
//     }
//   };

//   // --- Sidebar ---
//   const Sidebar = () => (
//     <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white h-screen fixed left-0 top-0 shadow-2xl">
//       <div className="p-6 border-b border-amber-900/30">
//         <div className="flex items-center space-x-3">
//           <div className="bg-amber-600 p-2 rounded-lg">
//             <Scale className="w-8 h-8 text-white" />
//           </div>
//           <div>
//             <h1 className="text-xl font-bold text-amber-500">LegalAI Pro</h1>
//             <p className="text-xs text-slate-400">Legal Intelligence Platform</p>
//           </div>
//         </div>
//       </div>

//       <nav className="p-4 space-y-2">
//         {[
//           { id: "dashboard", icon: Home, label: "Dashboard" },
//           { id: "chat", icon: MessageSquare, label: "AI Assistant" },
//           { id: "cases", icon: Briefcase, label: "Cases" },
//           { id: "calendar", icon: Calendar, label: "Calendar" },
//           { id: "documents", icon: FileText, label: "Documents" },
//         ].map((item) => (
//           <button
//             key={item.id}
//             onClick={() => setActiveTab(item.id)}
//             className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
//               activeTab === item.id
//                 ? "bg-amber-600 text-white"
//                 : "text-slate-300 hover:bg-slate-700 hover:text-white"
//             }`}
//           >
//             <item.icon className="w-5 h-5" />
//             <span className="font-medium">{item.label}</span>
//           </button>
//         ))}
//       </nav>

//       <div className="absolute bottom-0 w-64 p-4 border-t border-amber-900/30">
//         <div className="flex items-center space-x-3 mb-4 p-3 bg-slate-700/50 rounded-lg">
//           <User className="w-6 h-6 text-white" />
//           <p className="text-lg font-semibold">{user ? user.name : "Loading..."}</p>
//         </div>
//         <button
//           onClick={handleLogout}
//           className="w-full flex items-center space-x-2 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-all"
//         >
//           <LogOut className="w-4 h-4" />
//           <span className="text-sm">Logout</span>
//         </button>
//       </div>
//     </div>
//   );

//   // --- Case Card ---
//   const statusColors = {
//     active: "bg-green-100 text-green-800 border-green-200",
//     pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
//     closed: "bg-gray-100 text-gray-800 border-gray-200",
//     on_hold: "bg-orange-100 text-orange-800 border-orange-200",
//   };

//   const priorityColors = {
//     urgent: "bg-red-100 text-red-800 border-red-200",
//     high: "bg-orange-100 text-orange-800 border-orange-200",
//     medium: "bg-blue-100 text-blue-800 border-blue-200",
//     low: "bg-gray-100 text-gray-800 border-gray-200",
//   };

//   const filteredCases = cases.filter((c) => {
//     const matchesSearch =
//       c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       c.caseNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       c.clientName?.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesStatus = filterStatus === "all" || c.status === filterStatus;
//     const matchesPriority = filterPriority === "all" || c.priority === filterPriority;
//     return matchesSearch && matchesStatus && matchesPriority;
//   });

//   const CaseCard = ({ caseData }) => (
//     <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow">
//       <div className="flex justify-between items-start mb-3">
//         <div className="flex-1">
//           <div className="flex items-center gap-2 mb-2">
//             <span className="text-xs font-mono text-gray-500">{caseData.caseNumber}</span>
//             <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[caseData.status]}`}>
//               {caseData.status?.toUpperCase()}
//             </span>
//             <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${priorityColors[caseData.priority]}`}>
//               {caseData.priority?.toUpperCase()}
//             </span>
//           </div>
//           <h3 className="font-semibold text-gray-900 text-lg mb-1">{caseData.title}</h3>
//           <p className="text-sm text-gray-600 mb-3">{caseData.description || "No description available."}</p>
//         </div>
//       </div>
//       <div className="grid grid-cols-2 gap-3 mb-4">
//         <div className="flex items-center gap-2 text-sm">
//           <User className="w-4 h-4 text-gray-400" />
//           <div>
//             <p className="text-xs text-gray-500">Client</p>
//             <p className="font-medium text-gray-900">{caseData.clientName || "N/A"}</p>
//           </div>
//         </div>
//         <div className="flex items-center gap-2 text-sm">
//           <Calendar className="w-4 h-4 text-gray-400" />
//           <div>
//             <p className="text-xs text-gray-500">Next Hearing</p>
//             <p className="font-medium text-gray-900">{caseData.nextHearing || "N/A"}</p>
//           </div>
//         </div>
//       </div>
//       <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
//         <div className="flex items-center gap-4 text-xs text-gray-500">
//           <span>Updated {caseData.lastUpdated || "—"}</span>
//         </div>
//         <div className="flex gap-2">
//           <button onClick={() => setSelectedCase(caseData)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
//             <Eye className="w-4 h-4" />
//           </button>
//           <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg">
//             <Edit className="w-4 h-4" />
//           </button>
//           <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
//             <Trash2 className="w-4 h-4" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   const CaseDetailsModal = ({ caseData, onClose }) => (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
//         <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
//           <h2 className="text-xl font-bold text-gray-900">Case Details</h2>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
//             <XCircle className="w-6 h-6" />
//           </button>
//         </div>
//         <div className="p-6">
//           <h3 className="text-2xl font-bold text-gray-900 mb-4">{caseData.title}</h3>
//           <p className="text-gray-700 mb-6">{caseData.description}</p>
//         </div>
//       </div>
//     </div>
//   );

//   // --- Document View ---
//   const DocumentsView = () => (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-3xl font-bold text-slate-800 flex items-center">
//           <FileText className="w-8 h-8 mr-3 text-amber-600" /> Document Management
//         </h2>
//       </div>
//       <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//         {documents.map((doc) => (
//           <div key={doc.id} className="p-4 border border-slate-200 rounded-lg hover:border-amber-300">
//             <div className="flex items-center space-x-4">
//               <FileText className="w-6 h-6 text-amber-600" />
//               <div>
//                 <h4 className="font-semibold">{doc.name}</h4>
//                 <p className="text-sm text-slate-600">Uploaded: {doc.uploadDate}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   // --- Return Layout ---
//   return (
//     <div className="bg-slate-50 min-h-screen">
//       <Sidebar />
//       <div className="ml-64 p-8">
//         {activeTab === "dashboard" && <div>Dashboard</div>}
//         {activeTab === "chat" && (
//           <div className="bg-white p-6 rounded-lg shadow-lg">
//             <div className="overflow-y-auto h-[500px] space-y-4">
//               {chatMessages.map((m, i) => (
//                 <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
//                   <p
//                     className={`inline-block px-4 py-2 rounded-lg ${
//                       m.role === "user" ? "bg-amber-600 text-white" : "bg-slate-100"
//                     }`}
//                   >
//                     {m.content}
//                   </p>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-4 flex">
//               <input
//                 value={inputMessage}
//                 onChange={(e) => setInputMessage(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
//                 className="flex-1 border border-slate-300 rounded-lg px-3 py-2"
//                 placeholder="Ask something..."
//               />
//               <button onClick={handleSendMessage} className="ml-2 bg-amber-600 text-white px-4 py-2 rounded-lg">
//                 Send
//               </button>
//             </div>
//           </div>
//         )}

//         {activeTab === "documents" && <DocumentsView />}

//         {activeTab === "cases" && (
//           <div className="w-full">
//             {/* Header */}
//             <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 mb-6 p-6 rounded-xl">
//               <div className="flex justify-between items-center mb-4">
//                 <div>
//                   <h1 className="text-3xl font-bold text-gray-900">Cases</h1>
//                   <p className="text-gray-600 mt-1">Manage your legal cases</p>
//                 </div>
//                 <button
//                   onClick={() => alert("Add Case Form Coming Soon!")}
//                   className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center gap-2"
//                 >
//                   <Plus className="w-5 h-5" />
//                   Add New Case
//                 </button>
//               </div>

//               {/* Search and Filters */}
//               <div className="flex flex-col md:flex-row gap-4">
//                 <div className="flex-1 relative">
//                   <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                   <input
//                     type="text"
//                     placeholder="Search cases by number, title, or client..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
//                   />
//                 </div>
//                 <button
//                   onClick={() => setShowFilters(!showFilters)}
//                   className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
//                 >
//                   <Filter className="w-5 h-5" />
//                   Filters
//                   <ChevronDown
//                     className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`}
//                   />
//                 </button>
//               </div>

//               {showFilters && (
//                 <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                     <select
//                       value={filterStatus}
//                       onChange={(e) => setFilterStatus(e.target.value)}
//                       className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
//                     >
//                       <option value="all">All Status</option>
//                       <option value="active">Active</option>
//                       <option value="pending">Pending</option>
//                       <option value="closed">Closed</option>
//                     </select>

//                     <select
//                       value={filterPriority}
//                       onChange={(e) => setFilterPriority(e.target.value)}
//                       className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
//                     >
//                       <option value="all">All Priority</option>
//                       <option value="urgent">Urgent</option>
//                       <option value="high">High</option>
//                       <option value="medium">Medium</option>
//                       <option value="low">Low</option>
//                     </select>

//                     <select
//                       value={sortBy}
//                       onChange={(e) => setSortBy(e.target.value)}
//                       className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
//                     >
//                       <option value="date">Sort by Date</option>
//                       <option value="priority">Sort by Priority</option>
//                       <option value="status">Sort by Status</option>
//                     </select>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Cases Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               {loading ? (
//                 <p>Loading cases...</p>
//               ) : filteredCases.length === 0 ? (
//                 <div className="col-span-full text-center py-12 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200">
//                   <p className="text-gray-600">No cases found matching your filters.</p>
//                 </div>
//               ) : (
//                 filteredCases.map((caseData) => <CaseCard key={caseData._id} caseData={caseData} />)
//               )}
//             </div>

//             {selectedCase && (
//               <CaseDetailsModal caseData={selectedCase} onClose={() => setSelectedCase(null)} />
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LegalAIAssistant;



// src/components/LegalAIAssistant.jsx
// import React, { useState, useEffect, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Scale,
//   MessageSquare,
//   Calendar,
//   FileText,
//   Search,
//   Clock,
//   User,
//   Briefcase,
//   Plus,
//   Filter,
//   ChevronDown,
//   Eye,
//   Edit,
//   Trash2,
//   XCircle,
//   LogOut,
//   Home,
//   PlusCircle,
// } from "lucide-react";

// import LegalAssistantAddCase from "./LegalAssistantAddCase";

// const LegalAIAssistant = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [activeTab, setActiveTab] = useState("dashboard");

//   // chat
//   const [chatMessages, setChatMessages] = useState([
//     { role: "assistant", content: "Hello! I’m your Legal AI Assistant. How can I assist you today?" },
//   ]);
//   const [inputMessage, setInputMessage] = useState("");

//   // data
//   const [cases, setCases] = useState([]);
//   const [documents, setDocuments] = useState([]);
//   const [schedules, setSchedules] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // UI states for Cases view
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterStatus, setFilterStatus] = useState("all");
//   const [filterPriority, setFilterPriority] = useState("all");
//   const [sortBy, setSortBy] = useState("date");
//   const [showFilters, setShowFilters] = useState(false);
//   const [selectedCase, setSelectedCase] = useState(null);
//   const [showAddCaseForm, setShowAddCaseForm] = useState(false);

//   // fetch logged user
//   useEffect(() => {
//     const fetchUser = async () => {
//       const token = localStorage.getItem("token");
//       if (!token) return;
//       try {
//         const res = await fetch("http://localhost:8080/api/users/me", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (res.ok) {
//           const data = await res.json();
//           setUser(data);
//           // optionally store email for other components
//           localStorage.setItem("email", data.email);
//         }
//       } catch (err) {
//         console.error("Error fetching user:", err);
//       }
//     };
//     fetchUser();
//   }, []);

//   // fetch cases & data function (useCallback so we can call it from add-case onSuccess)
//   const fetchCasesAndData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const token = localStorage.getItem("token");
//       const [casesRes, docsRes, meetingsRes] = await Promise.all([
//         fetch("http://localhost:8080/api/cases", { headers: token ? { Authorization: `Bearer ${token}` } : {} }),
//         fetch("http://localhost:8080/api/documents", { headers: token ? { Authorization: `Bearer ${token}` } : {} }),
//         fetch("http://localhost:8080/api/meetings", { headers: token ? { Authorization: `Bearer ${token}` } : {} }),
//       ]);

//       let casesData = [];
//       if (casesRes.ok) {
//         const allCases = await casesRes.json();
//         // filter cases for logged-in lawyer by assignedLawyer.email
//         if (user && user.email) {
//           casesData = allCases.filter(
//             (c) => c.assignedLawyer && (c.assignedLawyer.email === user.email || c.assignedLawyer === user.email)
//           );
//         } else {
//           // if user not loaded yet, just show all for now
//           casesData = allCases;
//         }
//       }
//       if (docsRes.ok) setDocuments(await docsRes.json());
//       if (meetingsRes.ok) setSchedules(await meetingsRes.json());
//       setCases(casesData);
//     } catch (err) {
//       console.error("Error fetching data:", err);
//     } finally {
//       setLoading(false);
//     }
//   }, [user]);

//   // initial data load and refetch when user becomes available
//   useEffect(() => {
//     fetchCasesAndData();
//   }, [fetchCasesAndData]);

//   // logout
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   // chat send
//   const handleSendMessage = async () => {
//     if (!inputMessage.trim()) return;
//     setChatMessages((prev) => [...prev, { role: "user", content: inputMessage }]);
//     setInputMessage("");
//     try {
//       const res = await fetch("http://localhost:8080/api/ai/query", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ query: inputMessage }),
//       });
//       const txt = await res.text();
//       setChatMessages((prev) => [...prev, { role: "assistant", content: txt }]);
//     } catch (err) {
//       console.error(err);
//       setChatMessages((prev) => [...prev, { role: "assistant", content: "⚠️ Unable to connect to LegalAI backend." }]);
//     }
//   };

//   // Case UI helpers
//   const statusColors = {
//     active: "bg-green-100 text-green-800 border-green-200",
//     pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
//     closed: "bg-gray-100 text-gray-800 border-gray-200",
//     on_hold: "bg-orange-100 text-orange-800 border-orange-200",
//   };
//   const priorityColors = {
//     urgent: "bg-red-100 text-red-800 border-red-200",
//     high: "bg-orange-100 text-orange-800 border-orange-200",
//     medium: "bg-blue-100 text-blue-800 border-blue-200",
//     low: "bg-gray-100 text-gray-800 border-gray-200",
//   };

//   const filteredCases = cases.filter((c) => {
//     const q = searchTerm.trim().toLowerCase();
//     const matchesSearch =
//       !q ||
//       (c.title && c.title.toLowerCase().includes(q)) ||
//       (c.caseNumber && c.caseNumber.toLowerCase().includes(q)) ||
//       (c.clientName && c.clientName.toLowerCase().includes(q));
//     const matchesStatus = filterStatus === "all" || c.status === filterStatus;
//     const matchesPriority = filterPriority === "all" || c.priority === filterPriority;
//     return matchesSearch && matchesStatus && matchesPriority;
//   });

//   // CaseCard subcomponent
//   const CaseCard = ({ caseData }) => (
//     <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow">
//       <div className="flex justify-between items-start mb-3">
//         <div className="flex-1">
//           <div className="flex items-center gap-2 mb-2">
//             <span className="text-xs font-mono text-gray-500">{caseData.caseNumber || "—"}</span>
//             <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[caseData.status] || "bg-gray-100"}`}>
//               {(caseData.status || "UNKNOWN").toUpperCase()}
//             </span>
//             <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${priorityColors[caseData.priority] || "bg-gray-100"}`}>
//               {(caseData.priority || "MEDIUM").toUpperCase()}
//             </span>
//           </div>

//           <h3 className="font-semibold text-gray-900 text-lg mb-1">{caseData.title || caseData.caseTitle}</h3>
//           <p className="text-sm text-gray-600 mb-3">{caseData.description || "No description available."}</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-2 gap-3 mb-4">
//         <div className="flex items-center gap-2 text-sm">
//           <User className="w-4 h-4 text-gray-400" />
//           <div>
//             <p className="text-xs text-gray-500">Client</p>
//             <p className="font-medium text-gray-900">{caseData.clientName || "N/A"}</p>
//           </div>
//         </div>

//         <div className="flex items-center gap-2 text-sm">
//           <Clock className="w-4 h-4 text-gray-400" />
//           <div>
//             <p className="text-xs text-gray-500">Filed On</p>
//             <p className="font-medium text-gray-900">{caseData.filingDate || "N/A"}</p>
//           </div>
//         </div>
//       </div>

//       <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
//         <div className="flex items-center gap-4 text-xs text-gray-500">
//           <span>Updated {caseData.lastUpdated || "—"}</span>
//         </div>
//         <div className="flex gap-2">
//           <button onClick={() => setSelectedCase(caseData)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
//             <Eye className="w-4 h-4" />
//           </button>
//           <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg">
//             <Edit className="w-4 h-4" />
//           </button>
//           <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
//             <Trash2 className="w-4 h-4" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   const CaseDetailsModal = ({ caseData, onClose }) => (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
//         <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
//           <h2 className="text-xl font-bold text-gray-900">Case Details</h2>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
//             <XCircle className="w-6 h-6" />
//           </button>
//         </div>

//         <div className="p-6">
//           <h3 className="text-2xl font-bold text-gray-900 mb-4">{caseData.title || caseData.caseTitle}</h3>
//           <p className="text-gray-700 mb-6">{caseData.description}</p>

//           <div className="grid grid-cols-2 gap-6 mb-6">
//             <div>
//               <h4 className="text-sm font-semibold text-gray-500 mb-3">Case Information</h4>
//               <p className="text-sm text-gray-700"><strong>Client:</strong> {caseData.clientName}</p>
//               <p className="text-sm text-gray-700"><strong>Type:</strong> {caseData.caseType}</p>
//               <p className="text-sm text-gray-700"><strong>Court:</strong> {caseData.courtName}</p>
//             </div>

//             <div>
//               <h4 className="text-sm font-semibold text-gray-500 mb-3">Timeline</h4>
//               <p className="text-sm text-gray-700"><strong>Filed:</strong> {caseData.filingDate}</p>
//               <p className="text-sm text-gray-700"><strong>Next Hearing:</strong> {caseData.hearingDate || "N/A"}</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="bg-slate-50 min-h-screen">
//       {/* Sidebar */}
//       <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white h-screen fixed left-0 top-0 shadow-2xl">
//         <div className="p-6 border-b border-amber-900/30">
//           <div className="flex items-center space-x-3">
//             <div className="bg-amber-600 p-2 rounded-lg"><Scale className="w-8 h-8 text-white" /></div>
//             <div>
//               <h1 className="text-xl font-bold text-amber-500">LegalAI Pro</h1>
//               <p className="text-xs text-slate-400">Legal Intelligence Platform</p>
//             </div>
//           </div>
//         </div>

//         <nav className="p-4 space-y-2">
//           {[
//             { id: "dashboard", icon: Home, label: "Dashboard" },
//             { id: "chat", icon: MessageSquare, label: "AI Assistant" },
//             { id: "cases", icon: Briefcase, label: "Cases" },
//             { id: "calendar", icon: Calendar, label: "Calendar" },
//             { id: "documents", icon: FileText, label: "Documents" },
//           ].map((item) => (
//             <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${activeTab === item.id ? "bg-amber-600 text-white" : "text-slate-300 hover:bg-slate-700 hover:text-white"}`}>
//               <item.icon className="w-5 h-5" />
//               <span className="font-medium">{item.label}</span>
//             </button>
//           ))}
//         </nav>

//         <div className="absolute bottom-0 w-64 p-4 border-t border-amber-900/30">
//           <div className="flex items-center space-x-3 mb-4 p-3 bg-slate-700/50 rounded-lg">
//             <User className="w-6 h-6 text-white" />
//             <p className="text-lg font-semibold">{user ? user.name : "Loading..."}</p>
//           </div>
//           <button onClick={handleLogout} className="w-full flex items-center space-x-2 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-all">
//             <LogOut className="w-4 h-4" />
//             <span className="text-sm">Logout</span>
//           </button>
//         </div>
//       </div>

//       {/* Main area */}
//       <div className="ml-64 p-8">
//         {activeTab === "dashboard" && <div>Dashboard</div>}

//         {activeTab === "chat" && (
//           <div className="bg-white p-6 rounded-lg shadow-lg">
//             <div className="overflow-y-auto h-[500px] space-y-4">
//               {chatMessages.map((m, i) => (
//                 <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
//                   <p className={`inline-block px-4 py-2 rounded-lg ${m.role === "user" ? "bg-amber-600 text-white" : "bg-slate-100"}`}>{m.content}</p>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-4 flex">
//               <input value={inputMessage} onChange={(e) => setInputMessage(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSendMessage()} className="flex-1 border border-slate-300 rounded-lg px-3 py-2" placeholder="Ask something..." />
//               <button onClick={handleSendMessage} className="ml-2 bg-amber-600 text-white px-4 py-2 rounded-lg">Send</button>
//             </div>
//           </div>
//         )}

//         {activeTab === "documents" && (
//           <div className="space-y-6">
//             <div className="flex justify-between items-center">
//               <h2 className="text-3xl font-bold text-slate-800 flex items-center">
//                 <FileText className="w-8 h-8 mr-3 text-amber-600" /> Document Management
//               </h2>
//             </div>
//             <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//               {documents.map((d) => (
//                 <div key={d.id} className="p-4 border border-slate-200 rounded-lg hover:border-amber-300">
//                   <div className="flex items-center space-x-4">
//                     <FileText className="w-6 h-6 text-amber-600" />
//                     <div>
//                       <h4 className="font-semibold">{d.name}</h4>
//                       <p className="text-sm text-slate-600">Uploaded: {d.uploadDate}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* CASES Tab */}
//         {activeTab === "cases" && (
//           <div className="w-full">
//             {/* Header */}
//             <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 mb-6 p-6 rounded-xl">
//               <div className="flex justify-between items-center mb-4">
//                 <div>
//                   <h1 className="text-3xl font-bold text-gray-900">Cases</h1>
//                   <p className="text-gray-600 mt-1">Manage your legal cases</p>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <button onClick={() => setShowAddCaseForm((s) => !s)} className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center gap-2">
//                     <PlusCircle className="w-5 h-5" />
//                     <span>{showAddCaseForm ? "Close Form" : "Add New Case"}</span>
//                   </button>
//                 </div>
//               </div>

//               {/* Search & Filters */}
//               <div className="flex flex-col md:flex-row gap-4">
//                 <div className="flex-1 relative">
//                   <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                   <input type="text" placeholder="Search cases by number, title, or client..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent" />
//                 </div>

//                 <button onClick={() => setShowFilters((s) => !s)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
//                   <Filter className="w-5 h-5" />
//                   Filters
//                   <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`} />
//                 </button>
//               </div>

//               {showFilters && (
//                 <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                     <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg">
//                       <option value="all">All Status</option>
//                       <option value="active">Active</option>
//                       <option value="pending">Pending</option>
//                       <option value="closed">Closed</option>
//                     </select>

//                     <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg">
//                       <option value="all">All Priority</option>
//                       <option value="urgent">Urgent</option>
//                       <option value="high">High</option>
//                       <option value="medium">Medium</option>
//                       <option value="low">Low</option>
//                     </select>

//                     <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg">
//                       <option value="date">Sort by Date</option>
//                       <option value="priority">Sort by Priority</option>
//                       <option value="status">Sort by Status</option>
//                     </select>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Add Case Form - Inline */}
//             {showAddCaseForm && (
//               <div className="mb-6">
//                 <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
//                   <LegalAssistantAddCase
//                     onSuccess={() => {
//                       // refresh list and close add-form
//                       fetchCasesAndData();
//                       setShowAddCaseForm(false);
//                     }}
//                   />
//                 </div>
//               </div>
//             )}

//             {/* Cases grid/list */}
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               {loading ? (
//                 <p>Loading cases...</p>
//               ) : filteredCases.length === 0 ? (
//                 <div className="col-span-full text-center py-12 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200">
//                   <p className="text-gray-600">No cases found matching your filters.</p>
//                 </div>
//               ) : (
//                 filteredCases.map((c) => <CaseCard key={c.id || c._id || c.caseNumber} caseData={c} />)
//               )}
//             </div>

//             {selectedCase && <CaseDetailsModal caseData={selectedCase} onClose={() => setSelectedCase(null)} />}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LegalAIAssistant;

import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Scale,
  MessageSquare,
  Calendar,
  FileText,
  Search,
  Clock,
  User,
  Briefcase,
  Plus,
  Filter,
  ChevronDown,
  Eye,
  Edit,
  Trash2,
  XCircle,
  LogOut,
  Home,
  PlusCircle,
} from "lucide-react";

import LegalAssistantAddCase from "./LegalAssistantAddCase";
import LegalAssistantCalendar from "./LegalAssistantCalendar";
import LegalAssistantDocuments from "./LegalAssistantDocuments";
import LegalDashboardHome from "./LegalDashboardHome";

const LegalAIAssistant = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");

  // chat
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", content: "Hello! I’m your Legal AI Assistant. How can I assist you today?" },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [file, setFile] = useState(null);


  // data
  const [cases, setCases] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  // UI states for Cases view
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [showAddCaseForm, setShowAddCaseForm] = useState(false);

  // fetch logged user
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;
      try {
        const res = await fetch("http://localhost:8080/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
          // optionally store email for other components
          localStorage.setItem("email", data.email);
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };
    fetchUser();
  }, []);

  // fetch cases & data function (useCallback so we can call it from add-case onSuccess)
  const fetchCasesAndData = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      // const [casesRes, docsRes, meetingsRes] = await Promise.all([
      //   fetch("http://localhost:8080/api/cases", { headers: token ? { Authorization: `Bearer ${token}` } : {} }),
      //   fetch("http://localhost:8080/api/documents", { headers: token ? { Authorization: `Bearer ${token}` } : {} }),
      //   fetch("http://localhost:8080/api/meetings", { headers: token ? { Authorization: `Bearer ${token}` } : {} }),
      // ]);
      const [casesRes, docsRes, meetingsRes] = await Promise.all([
  fetch("http://localhost:8080/api/cases", { headers: token ? { Authorization: `Bearer ${token}` } : {} }),
  // fetch(`http://localhost:8080/api/docs/by-user/${user?.email}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} }),
  fetch(`http://localhost:8080/api/docs/by-user?email=${user?.email}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} }),

  fetch("http://localhost:8080/api/meetings", { headers: token ? { Authorization: `Bearer ${token}` } : {} }),
]);


      let casesData = [];
      if (casesRes.ok) {
        const allCases = await casesRes.json();
        // filter cases for logged-in lawyer by assignedLawyer.email
        if (user && user.email) {
          casesData = allCases.filter(
            (c) => c.assignedLawyer && (c.assignedLawyer.email === user.email || c.assignedLawyer === user.email)
          );
        } else {
          // if user not loaded yet, just show all for now
          casesData = allCases;
        }
      }
      if (docsRes.ok) setDocuments(await docsRes.json());
      if (meetingsRes.ok) setSchedules(await meetingsRes.json());
      setCases(casesData);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // initial data load and refetch when user becomes available
  useEffect(() => {
    fetchCasesAndData();
  }, [fetchCasesAndData]);

  // logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // chat send
//   const handleSendMessage = async () => {
//     if (!inputMessage.trim()) return;
//     setChatMessages((prev) => [...prev, { role: "user", content: inputMessage }]);
//     setInputMessage("");
//     try {
//       // const res = await fetch("http://localhost:8080/api/ai/chat", {
//       //   method: "POST",
//       //   headers: { "Content-Type": "application/json" },
//       //   body: JSON.stringify({ query: inputMessage }),
//       // });
//       const res = await fetch("http://localhost:8080/api/ai/chat", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ prompt: inputMessage }), // 👈 must use "prompt"
// });

//       const txt = await res.text();
//       setChatMessages((prev) => [...prev, { role: "assistant", content: txt }]);
//     } catch (err) {
//       console.error(err);
//       setChatMessages((prev) => [...prev, { role: "assistant", content: "⚠️ Unable to connect to LegalAI backend." }]);
//     }
//   };

const handleSendMessage = async () => {
  if (!inputMessage.trim()) return;

  setChatMessages((prev) => [
    ...prev,
    { role: "user", content: inputMessage },
  ]);

  const userMsg = inputMessage;
  setInputMessage("");

  try {
    const res = await fetch("http://localhost:8080/api/ai/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: userMsg }), // ✅ send query key
    });

    const txt = await res.text();
    setChatMessages((prev) => [
      ...prev,
      { role: "assistant", content: txt },
    ]);
  } catch (err) {
    console.error(err);
    setChatMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: "⚠️ Unable to connect to LegalAI backend.",
      },
    ]);
  }
};
const handleSummarize = async () => {
  if (!file) {
    alert("Please upload a document first.");
    return;
  }

  setChatMessages((prev) => [
    ...prev,
    { role: "assistant", content: "📄 Summarizing your document, please wait..." },
  ]);

  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await fetch("http://localhost:8080/api/ai/summarize", {
      method: "POST",
      body: formData,
    });
    const text = await res.text();
    setChatMessages((prev) => [
      ...prev,
      { role: "assistant", content: text },
    ]);
  } catch (err) {
    console.error(err);
    setChatMessages((prev) => [
      ...prev,
      { role: "assistant", content: "⚠️ Error summarizing document." },
    ]);
  }
};

const handleAskFromDoc = async () => {
  if (!file || !inputMessage.trim()) {
    alert("Please upload a document and ask a question.");
    return;
  }

  setChatMessages((prev) => [
    ...prev,
    { role: "user", content: inputMessage },
  ]);

  const formData = new FormData();
  formData.append("file", file);
  formData.append("question", inputMessage);

  setInputMessage("");

  try {
    const res = await fetch("http://localhost:8080/api/ai/ask", {
      method: "POST",
      body: formData,
    });
    const text = await res.text();
    setChatMessages((prev) => [
      ...prev,
      { role: "assistant", content: text },
    ]);
  } catch (err) {
    console.error(err);
    setChatMessages((prev) => [
      ...prev,
      { role: "assistant", content: "⚠️ Unable to answer from document." },
    ]);
  }
};


  // Case UI helpers
  const statusColors = {
    active: "bg-green-100 text-green-800 border-green-200",
    pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    closed: "bg-gray-100 text-gray-800 border-gray-200",
    on_hold: "bg-orange-100 text-orange-800 border-orange-200",
  };
  const priorityColors = {
    urgent: "bg-red-100 text-red-800 border-red-200",
    high: "bg-orange-100 text-orange-800 border-orange-200",
    medium: "bg-blue-100 text-blue-800 border-blue-200",
    low: "bg-gray-100 text-gray-800 border-gray-200",
  };

  // const filteredCases = cases.filter((c) => {
  //   const q = searchTerm.trim().toLowerCase();
  //   const matchesSearch =
  //     !q ||
  //     (c.title && c.title.toLowerCase().includes(q)) ||
  //     (c.caseNumber && c.caseNumber.toLowerCase().includes(q)) ||
  //     (c.clientName && c.clientName.toLowerCase().includes(q));
  //   const matchesStatus = filterStatus === "all" || c.status === filterStatus;
  //   const matchesPriority = filterPriority === "all" || c.priority === filterPriority;
  //   return matchesSearch && matchesStatus && matchesPriority;
  // });
  const filteredCases = cases.filter((c) => {
  const q = searchTerm.trim().toLowerCase();

  const matchesSearch =
    !q ||
    (c.title && c.title.toLowerCase().includes(q)) ||
    (c.caseNumber && c.caseNumber.toLowerCase().includes(q)) ||
    (c.clientName && c.clientName.toLowerCase().includes(q));

  const status = c.status ? c.status.toLowerCase() : "";
  const priority = c.priority ? c.priority.toLowerCase() : "";

  const matchesStatus =
    filterStatus === "all" || status === filterStatus.toLowerCase();
  const matchesPriority =
    filterPriority === "all" || priority === filterPriority.toLowerCase();

  return matchesSearch && matchesStatus && matchesPriority;
});


  // CaseCard subcomponent
  const CaseCard = ({ caseData }) => (
    <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono text-gray-500">{caseData.caseNumber || "—"}</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[caseData.status] || "bg-gray-100"}`}>
              {(caseData.status || "UNKNOWN").toUpperCase()}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${priorityColors[caseData.priority] || "bg-gray-100"}`}>
              {(caseData.priority || "MEDIUM").toUpperCase()}
            </span>
          </div>

          <h3 className="font-semibold text-gray-900 text-lg mb-1">{caseData.title || caseData.caseTitle}</h3>
          <p className="text-sm text-gray-600 mb-3">{caseData.description || "No description available."}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Client</p>
            <p className="font-medium text-gray-900">{caseData.clientName || "N/A"}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Filed On</p>
            <p className="font-medium text-gray-900">{caseData.filingDate || "N/A"}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span>Updated {caseData.lastUpdated || "—"}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setSelectedCase(caseData)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
            <Eye className="w-4 h-4" />
          </button>
          <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg">
            <Edit className="w-4 h-4" />
          </button>
          <button
  onClick={() => handleDeleteCase(caseData.id)}
  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
  title="Delete this case permanently"
>
  <Trash2 className="w-4 h-4" />
</button>

        </div>
      </div>
    </div>
  );
// 🔹 Permanently delete a case by ID
const handleDeleteCase = async (caseId) => {
  if (!window.confirm("Are you sure you want to permanently delete this case?")) return;

  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`http://localhost:8080/api/cases/${caseId}`, {
      method: "DELETE",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });

    if (res.ok) {
      alert("Case deleted successfully!");
      fetchCasesAndData(); // ✅ refresh the case list
    } else {
      const err = await res.text();
      alert("Failed to delete case: " + err);
    }
  } catch (err) {
    console.error("Error deleting case:", err);
    alert("Error deleting case: " + err.message);
  }
};

  const CaseDetailsModal = ({ caseData, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Case Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">{caseData.title || caseData.caseTitle}</h3>
          <p className="text-gray-700 mb-6">{caseData.description}</p>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-500 mb-3">Case Information</h4>
              <p className="text-sm text-gray-700"><strong>Client:</strong> {caseData.clientName}</p>
              <p className="text-sm text-gray-700"><strong>Type:</strong> {caseData.caseType}</p>
              <p className="text-sm text-gray-700"><strong>Court:</strong> {caseData.courtName}</p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-500 mb-3">Timeline</h4>
              <p className="text-sm text-gray-700"><strong>Filed:</strong> {caseData.filingDate}</p>
              <p className="text-sm text-gray-700"><strong>Next Hearing:</strong> {caseData.hearingDate || "N/A"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white h-screen fixed left-0 top-0 shadow-2xl">
        <div className="p-6 border-b border-amber-900/30">
          <div className="flex items-center space-x-3">
            <div className="bg-amber-600 p-2 rounded-lg"><Scale className="w-8 h-8 text-white" /></div>
            <div>
              <h1 className="text-xl font-bold text-amber-500">LegalAI Pro</h1>
              <p className="text-xs text-slate-400">Legal Intelligence Platform</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {[
            { id: "dashboard", icon: Home, label: "Dashboard" },
            { id: "chat", icon: MessageSquare, label: "AI Assistant" },
            { id: "cases", icon: Briefcase, label: "Cases" },
            { id: "calendar", icon: Calendar, label: "Calendar" },
            { id: "documents", icon: FileText, label: "Documents" },
          ].map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${activeTab === item.id ? "bg-amber-600 text-white" : "text-slate-300 hover:bg-slate-700 hover:text-white"}`}>
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-64 p-4 border-t border-amber-900/30">
          <div className="flex items-center space-x-3 mb-4 p-3 bg-slate-700/50 rounded-lg">
            <User className="w-6 h-6 text-white" />
            <p className="text-lg font-semibold">{user ? user.name : "Loading..."}</p>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center space-x-2 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-all">
            <LogOut className="w-4 h-4" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </div>

      {/* Main area */}
      <div className="ml-64 p-8">
        {activeTab === "dashboard" && <div></div>}

        {/* {activeTab === "chat" && (
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="overflow-y-auto h-[500px] space-y-4">
              {chatMessages.map((m, i) => (
                <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                  <p className={`inline-block px-4 py-2 rounded-lg ${m.role === "user" ? "bg-amber-600 text-white" : "bg-slate-100"}`}>{m.content}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex">
              <input value={inputMessage} onChange={(e) => setInputMessage(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSendMessage()} className="flex-1 border border-slate-300 rounded-lg px-3 py-2" placeholder="Ask something..." />
              <button onClick={handleSendMessage} className="ml-2 bg-amber-600 text-white px-4 py-2 rounded-lg">Send</button>
            </div>
          </div>
        )} */}
        {activeTab === "chat" && (
  <div className="bg-white p-6 rounded-lg shadow-lg space-y-4">

    {/* Chat Messages */}
    <div className="overflow-y-auto h-[500px] space-y-4 border border-slate-200 rounded-lg p-3">
      {chatMessages.map((m, i) => (
        <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
          <p
            className={`inline-block px-4 py-2 rounded-lg whitespace-pre-line ${
              m.role === "user"
                ? "bg-amber-600 text-white"
                : "bg-slate-100 text-gray-800"
            }`}
            dangerouslySetInnerHTML={{ __html: m.content }}
          />
        </div>
      ))}
    </div>

    {/* Upload Section */}
    {/* <div className="border-t pt-4">
      <h3 className="font-semibold mb-2 text-gray-800">📄 Upload Legal Document</h3>
      <input
        type="file"
        accept=".pdf,.docx,.txt"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-3 block text-sm text-gray-700"
      />
      <div className="flex gap-3">
        <button
          onClick={handleSummarize}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Summarize Document
        </button>
        <button
          onClick={handleAskFromDoc}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Ask from Document
        </button>
      </div>
    </div> */}
    {/* Upload Section */}
{/* <div className="border-t pt-6 mt-4">
  <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
    <span className="bg-amber-500 text-white w-8 h-8 flex items-center justify-center rounded-full font-semibold">
      📄
    </span>
    Upload & Analyze Legal Document
  </h3>

  <div className="bg-gradient-to-br from-white via-amber-50 to-amber-100 border border-amber-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
    <label className="block text-sm font-medium text-slate-700 mb-2">
      Select a file (.pdf, .docx, .txt)
    </label>
    <input
      type="file"
      accept=".pdf,.docx,.txt"
      onChange={(e) => setFile(e.target.files[0])}
      className="w-full border border-slate-300 rounded-lg px-3 py-2 mb-4 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
    />

    <div className="flex flex-wrap gap-4">
      <button
        onClick={handleSummarize}
        className="bg-gradient-to-r from-blue-900 to-blue-800 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform"
      >
        ✨ Summarize Document
      </button>

      <button
        onClick={handleAskFromDoc}
        className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform"
      >
        💬 Ask from Document
      </button>
    </div>
  </div>
</div> */}
{/* Upload Section */}
<div className="border-t pt-6 mt-4">
  <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
    <span className="bg-amber-500 text-white w-8 h-8 flex items-center justify-center rounded-full font-semibold">
      📄
    </span>
    Upload & Summarize Legal Document
  </h3>

  <div className="bg-gradient-to-br from-white via-amber-50 to-amber-100 border border-amber-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
    <label className="block text-sm font-medium text-slate-700 mb-2">
      Select a file (.pdf, .docx, .txt)
    </label>
    <input
      type="file"
      accept=".pdf,.docx,.txt"
      onChange={(e) => setFile(e.target.files[0])}
      className="w-full border border-slate-300 rounded-lg px-3 py-2 mb-4 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
    />

    <button
      onClick={handleSummarize}
      className="bg-gradient-to-r from-blue-900 to-blue-800 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform"
    >
      ✨ Summarize Document
    </button>
  </div>
</div>



    {/* Chat Input */}
    <div className="mt-4 flex">
      <input
        value={inputMessage}
        onChange={(e) => setInputMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
        className="flex-1 border border-slate-300 rounded-lg px-3 py-2"
        placeholder="Ask something..."
      />
      <button
        onClick={handleSendMessage}
        className="ml-2 bg-amber-600 text-white px-4 py-2 rounded-lg"
      >
        Send
      </button>
    </div>
  </div>
)}

        

        {/* {activeTab === "documents" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-slate-800 flex items-center">
                <FileText className="w-8 h-8 mr-3 text-amber-600" /> Document Management
              </h2>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
              {documents.map((d) => (
                <div key={d.id} className="p-4 border border-slate-200 rounded-lg hover:border-amber-300">
                  <div className="flex items-center space-x-4">
                    <FileText className="w-6 h-6 text-amber-600" />
                    <div>
                      <h4 className="font-semibold">{d.name}</h4>
                      <p className="text-sm text-slate-600">Uploaded: {d.uploadDate}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )} */}

        {/* CASES Tab */}
        {activeTab === "cases" && (
          <div className="w-full">
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 mb-6 p-6 rounded-xl">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Cases</h1>
                  <p className="text-gray-600 mt-1">Manage your legal cases</p>
                </div>

                <div className="flex items-center gap-3">
                  <button onClick={() => setShowAddCaseForm((s) => !s)} className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center gap-2">
                    <PlusCircle className="w-5 h-5" />
                    <span>{showAddCaseForm ? "Close Form" : "Add New Case"}</span>
                  </button>
                </div>
              </div>

              {/* Search & Filters */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input type="text" placeholder="Search cases by number, title, or client..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent" />
                </div>

                <button onClick={() => setShowFilters((s) => !s)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                  <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`} />
                </button>
              </div>

              {showFilters && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg">
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="closed">Closed</option>
                    </select>

                    <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg">
                      <option value="all">All Priority</option>
                      <option value="urgent">Urgent</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>

                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg">
                      <option value="date">Sort by Date</option>
                      <option value="priority">Sort by Priority</option>
                      <option value="status">Sort by Status</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Add Case Form - Inline */}
            {showAddCaseForm && (
              <div className="mb-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <LegalAssistantAddCase
                    onSuccess={() => {
                      // refresh list and close add-form
                      fetchCasesAndData();
                      setShowAddCaseForm(false);
                    }}
                  />
                </div>
              </div>
            )}

            {/* Cases grid/list */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {loading ? (
                <p>Loading cases...</p>
              ) : filteredCases.length === 0 ? (
                <div className="col-span-full text-center py-12 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200">
                  <p className="text-gray-600">No cases found matching your filters.</p>
                </div>
              ) : (
                filteredCases.map((c) => <CaseCard key={c.id || c._id || c.caseNumber} caseData={c} />)
              )}
            </div>

            {selectedCase && <CaseDetailsModal caseData={selectedCase} onClose={() => setSelectedCase(null)} />}
          </div>
        )}
        {activeTab === "calendar" && <LegalAssistantCalendar />}
        {activeTab === "documents" && <LegalAssistantDocuments />}
        {activeTab === "dashboard" && <LegalDashboardHome />}


      </div>
    </div>
  );
};

export default LegalAIAssistant;  