// import React, { useState, useEffect } from "react";
// import { FileText, Eye, Download, PlusCircle } from "lucide-react";

// const LegalAssistantDocuments = () => {
//   const [documents, setDocuments] = useState([]);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [caseId, setCaseId] = useState("");
//   const [showUploadForm, setShowUploadForm] = useState(false);
//   const token = localStorage.getItem("token");

//   // Fetch documents
//   const fetchDocuments = async () => {
//     try {
//       const res = await fetch("http://localhost:8080/api/documents", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (res.ok) {
//         const data = await res.json();
//         setDocuments(data);
//       }
//     } catch (err) {
//       console.error("Error fetching documents:", err);
//     }
//   };

//   useEffect(() => {
//     fetchDocuments();
//   }, []);

//   // Handle file upload
//   const handleUpload = async (e) => {
//     e.preventDefault();
//     if (!selectedFile) return alert("Please select a file first!");
//     const formData = new FormData();
//     formData.append("file", selectedFile);
//     if (caseId) formData.append("caseId", caseId);

//     try {
//       const res = await fetch("http://localhost:8080/api/documents/upload", {
//         method: "POST",
//         headers: { Authorization: `Bearer ${token}` },
//         body: formData,
//       });
//       if (res.ok) {
//         alert("Document uploaded successfully!");
//         setSelectedFile(null);
//         setCaseId("");
//         setShowUploadForm(false);
//         fetchDocuments();
//       } else {
//         alert("Failed to upload document.");
//       }
//     } catch (err) {
//       console.error("Error uploading document:", err);
//     }
//   };

//   // View and download
//   const handleView = (path) => window.open(`http://localhost:8080/api/documents/view?path=${encodeURIComponent(path)}`, "_blank");
//   const handleDownload = (path, filename) => {
//     const link = document.createElement("a");
//     link.href = `http://localhost:8080/api/documents/download?path=${encodeURIComponent(path)}`;
//     link.download = filename;
//     link.click();
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h2 className="text-3xl font-bold text-slate-800 flex items-center">
//           <FileText className="w-8 h-8 mr-3 text-amber-600" /> Document Management
//         </h2>
//         <button
//           onClick={() => setShowUploadForm((s) => !s)}
//           className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center gap-2"
//         >
//           <PlusCircle className="w-5 h-5" />
//           <span>{showUploadForm ? "Close Form" : "Add Document"}</span>
//         </button>
//       </div>

//       {/* Upload Form */}
//       {showUploadForm && (
//         <form onSubmit={handleUpload} className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">Select File</label>
//               <input
//                 type="file"
//                 onChange={(e) => setSelectedFile(e.target.files[0])}
//                 className="w-full border border-slate-300 rounded-lg px-3 py-2"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">Case ID (optional)</label>
//               <input
//                 type="text"
//                 placeholder="Enter Case ID"
//                 value={caseId}
//                 onChange={(e) => setCaseId(e.target.value)}
//                 className="w-full border border-slate-300 rounded-lg px-3 py-2"
//               />
//             </div>
//           </div>
//           <button
//             type="submit"
//             className="mt-4 bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors"
//           >
//             Upload Document
//           </button>
//         </form>
//       )}

//       {/* Documents List */}
//       <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//         {documents.length === 0 ? (
//           <p className="text-slate-500 text-center py-10">No documents uploaded yet.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
//             {documents.map((d) => (
//               <div key={d.id} className="p-4 border border-slate-200 rounded-lg hover:border-amber-300 transition-colors">
//                 <div className="flex items-center space-x-4 mb-3">
//                   <FileText className="w-6 h-6 text-amber-600" />
//                   <div>
//                     <h4 className="font-semibold text-slate-800">{d.filename}</h4>
//                     <p className="text-sm text-slate-600">Uploaded: {d.uploadedAt?.slice(0, 10)}</p>
//                   </div>
//                 </div>
//                 <div className="flex justify-between mt-3">
//                   <button
//                     onClick={() => handleView(d.storagePath)}
//                     className="flex items-center gap-1 text-blue-600 hover:underline"
//                   >
//                     <Eye className="w-4 h-4" /> View
//                   </button>
//                   <button
//                     onClick={() => handleDownload(d.storagePath, d.filename)}
//                     className="flex items-center gap-1 text-green-600 hover:underline"
//                   >
//                     <Download className="w-4 h-4" /> Download
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LegalAssistantDocuments;
// import React, { useState, useEffect } from "react";
// import { FileText, Eye, Download, PlusCircle } from "lucide-react";

// const LegalAssistantDocuments = () => {
//   const [documents, setDocuments] = useState([]);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [caseId, setCaseId] = useState("");
//   const [showUploadForm, setShowUploadForm] = useState(false);

//   const token = localStorage.getItem("token");
//   const user = JSON.parse(localStorage.getItem("user")); // assuming { email, role, name }

//   // Fetch lawyer documents
//   const fetchDocuments = async () => {
//     if (!user?.email) return;
//     try {
//       const res = await fetch(`http://localhost:8080/api/docs/by-user/${user.email}`);
//       if (res.ok) {
//         const data = await res.json();
//         setDocuments(data);
//       } else {
//         console.error("Failed to fetch documents");
//       }
//     } catch (err) {
//       console.error("Error fetching documents:", err);
//     }
//   };

//   useEffect(() => {
//     fetchDocuments();
//   }, [user]);

//   // Upload file
//   const handleUpload = async (e) => {
//     e.preventDefault();
//     if (!selectedFile) return alert("Please select a file first!");
//     if (!user?.email) return alert("Please log in first!");

//     const formData = new FormData();
//     formData.append("file", selectedFile);
//     formData.append("userEmail", user.email);
//     if (caseId) formData.append("caseId", caseId);

//     try {
//       const res = await fetch("http://localhost:8080/api/docs/upload", {
//         method: "POST",
//         body: formData,
//       });
//       if (res.ok) {
//         alert("Document uploaded successfully!");
//         setSelectedFile(null);
//         setCaseId("");
//         setShowUploadForm(false);
//         fetchDocuments();
//       } else {
//         alert("Failed to upload document.");
//       }
//     } catch (err) {
//       console.error("Error uploading document:", err);
//     }
//   };

//   // View/download
//   const handleView = (path) => {
//     window.open(`http://localhost:8080/${path}`, "_blank");
//   };

//   const handleDownload = (path, filename) => {
//     const link = document.createElement("a");
//     link.href = `http://localhost:8080/${path}`;
//     link.download = filename;
//     link.click();
//   };

//   if (!user) {
//     return (
//       <div className="text-center py-10 text-slate-600 text-lg">
//         Please log in to upload or view your documents.
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h2 className="text-3xl font-bold text-slate-800 flex items-center">
//           <FileText className="w-8 h-8 mr-3 text-amber-600" /> Document Management
//         </h2>
//         <button
//           onClick={() => setShowUploadForm((s) => !s)}
//           className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center gap-2"
//         >
//           <PlusCircle className="w-5 h-5" />
//           <span>{showUploadForm ? "Close Form" : "Add Document"}</span>
//         </button>
//       </div>

//       {/* Upload Form */}
//       {showUploadForm && (
//         <form onSubmit={handleUpload} className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">Select File</label>
//               <input
//                 type="file"
//                 onChange={(e) => setSelectedFile(e.target.files[0])}
//                 className="w-full border border-slate-300 rounded-lg px-3 py-2"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">Case ID (optional)</label>
//               <input
//                 type="text"
//                 placeholder="Enter Case ID"
//                 value={caseId}
//                 onChange={(e) => setCaseId(e.target.value)}
//                 className="w-full border border-slate-300 rounded-lg px-3 py-2"
//               />
//             </div>
//           </div>
//           <button
//             type="submit"
//             className="mt-4 bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors"
//           >
//             Upload Document
//           </button>
//         </form>
//       )}

//       {/* Documents List */}
//       <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
//         {documents.length === 0 ? (
//           <p className="text-slate-500 text-center py-10">No documents uploaded yet.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
//             {documents.map((d) => (
//               <div
//                 key={d.id}
//                 className="p-4 border border-slate-200 rounded-lg hover:border-amber-300 transition-colors"
//               >
//                 <div className="flex items-center space-x-4 mb-3">
//                   <FileText className="w-6 h-6 text-amber-600" />
//                   <div>
//                     <h4 className="font-semibold text-slate-800">{d.filename}</h4>
//                     <p className="text-sm text-slate-600">Uploaded: {d.uploadedAt?.slice(0, 10)}</p>
//                   </div>
//                 </div>
//                 <div className="flex justify-between mt-3">
//                   <button
//                     onClick={() => handleView(d.storagePath)}
//                     className="flex items-center gap-1 text-blue-600 hover:underline"
//                   >
//                     <Eye className="w-4 h-4" /> View
//                   </button>
//                   <button
//                     onClick={() => handleDownload(d.storagePath, d.filename)}
//                     className="flex items-center gap-1 text-green-600 hover:underline"
//                   >
//                     <Download className="w-4 h-4" /> Download
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LegalAssistantDocuments;


import React, { useState, useEffect } from "react";
import { FileText, Eye, Download, PlusCircle } from "lucide-react";

const LegalAssistantDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [caseId, setCaseId] = useState("");
  const [customName, setCustomName] = useState("");
  const [showUploadForm, setShowUploadForm] = useState(false);

  const user = JSON.parse(localStorage.getItem("user")); // assuming { email, role, name }

  // Fetch lawyer’s documents
//   const fetchDocuments = async () => {
//     if (!user?.email) return;
//     try {
//     //   const res = await fetch(`http://localhost:8080/api/docs/by-user/${user.email}`);
//     const res = await fetch(`http://localhost:8080/api/docs/by-user?email=${user.email}`);

//       if (res.ok) {
//         const data = await res.json();
//         setDocuments(data);
//       } else {
//         console.error("Failed to fetch documents");
//       }
//     } catch (err) {
//       console.error("Error fetching documents:", err);
//     }
//   };

// const fetchDocuments = async () => {
//   if (!user?.email) return;
//   try {
//     console.log("Fetching documents for:", user.email);  // 🟢 Add this line
//     const res = await fetch(`http://localhost:8080/api/docs/by-user?email=${user.email}`);

//     if (res.ok) {
//       const data = await res.json();
//       console.log("Fetched documents from backend:", data); // 👈 ADD THIS LINE
//       setDocuments(data);
//     } else {
//       console.error("Failed to fetch documents");
//     }
//   } catch (err) {
//     console.error("Error fetching documents:", err);
//   }
// };
// const fetchDocuments = async () => {
//   if (!user?.email) return;
//   try {
//     const token = localStorage.getItem("token"); // ✅ Add this
//     //console.log("Fetching documents for:", user.email);

//     const res = await fetch(`http://localhost:8080/api/docs/by-user?email=${user.email}`, {
//       headers: token ? { Authorization: `Bearer ${token}` } : {}, // ✅ Add header
//     });

//     if (res.ok) {
//       const data = await res.json();
//       console.log("Fetched documents from backend:", data);
//       setDocuments(data);
//     } else {
//       console.error("Failed to fetch documents:", res.status);
//     }
//   } catch (err) {
//     console.error("Error fetching documents:", err);
//   }
// };


// //   useEffect(() => {
// //     fetchDocuments();
// //   }, [user]);
// useEffect(() => {
//   //console.log("User from localStorage:", user);   // 🟢 Add this line
//   fetchDocuments();
// }, [user]);

const fetchDocuments = async () => {
  if (!user?.email) return;
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`http://localhost:8080/api/docs/by-user?email=${user.email}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });

    if (res.ok) {
      const data = await res.json();
      console.log("Fetched documents from backend:", data);
      setDocuments(data);
    } else {
      console.error("Failed to fetch documents:", res.status);
    }
  } catch (err) {
    console.error("Error fetching documents:", err);
  }
};

// ✅ FIXED useEffect
useEffect(() => {
  if (user?.email) {
    console.log("Fetching documents for user:", user.email);
    fetchDocuments();
  }
}, []); // ✅ Run only once on mount

  // Upload file
//   const handleUpload = async (e) => {
//     e.preventDefault();
//     if (!selectedFile) return alert("Please select a file first!");
//     if (!user?.email) return alert("Please log in first!");

//     const formData = new FormData();
//     formData.append("file", selectedFile);
//     formData.append("userEmail", user.email);
//     if (caseId) formData.append("caseId", caseId);
//     if (customName) formData.append("customName", customName);

//      try {
//     //   const res = await fetch("http://localhost:8080/api/docs/upload", {
//     //     method: "POST",
//     //     body: formData,
//     //   });
//     const res = await fetch("http://localhost:8080/api/docs/upload", {
//   method: "POST",
//   body: formData,
//   credentials: "include", // ✅ this matches Spring Boot CORS config
// });

//       if (res.ok) {
//         alert("Document uploaded successfully!");
//         setSelectedFile(null);
//         setCaseId("");
//         setCustomName("");
//         setShowUploadForm(false);
//         fetchDocuments();
//       } else {
//         alert("Failed to upload document.");
//       }
//     } catch (err) {
//       console.error("Error uploading document:", err);
//     }
//   };

const handleUpload = async (e) => {
  e.preventDefault();

  if (!selectedFile) return alert("Please select a file!");

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token"); // ✅ get your JWT token here

  if (!user?.email) {
    return alert("Please log in again — user email missing.");
  }

  const formData = new FormData();
  formData.append("file", selectedFile);
  formData.append("userEmail", user.email);
  if (caseId) formData.append("caseId", caseId);
  if (customName) formData.append("customName", customName);

  try {
    const res = await fetch("http://localhost:8080/api/docs/upload", {
      method: "POST",
      body: formData,
      headers: token ? { Authorization: `Bearer ${token}` } : {}, // ✅ Add Authorization header here
    });

    if (res.ok) {
      alert("Document uploaded successfully!");
      setSelectedFile(null);
      setCaseId("");
      setCustomName("");
      setShowUploadForm(false);
      fetchDocuments();
    } else {
      const text = await res.text();
      console.error("Upload failed:", text);
      alert("Upload failed: " + text);
    }
  } catch (err) {
    console.error("Error uploading:", err);
    alert("Error uploading: " + err.message);
  }
};


  // View/download handlers
//   const handleView = (path) => window.open(`http://localhost:8080/${path}`, "_blank");
//   const handleDownload = (path, filename) => {
//     const link = document.createElement("a");
//     link.href = `http://localhost:8080/${path}`;
//     link.download = filename;
//     link.click();
//   };
const handleView = (path) => {
  const url = path.startsWith("http")
    ? path
    : `http://localhost:8080/${path}`;
  window.open(url, "_blank");
};

const handleDownload = (path, filename) => {
  const url = path.startsWith("http")
    ? path
    : `http://localhost:8080/${path}`;
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
};


  if (!user) {
    return (
      <div className="text-center py-16 text-slate-600 text-lg bg-white shadow-lg rounded-xl border border-slate-200">
        Please log in to upload or view your documents.
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center">
          <FileText className="w-8 h-8 mr-3 text-amber-600" /> Document Management
        </h2>
        <button
          onClick={() => setShowUploadForm((s) => !s)}
          className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all flex items-center gap-2 shadow-md hover:shadow-lg"
        >
          <PlusCircle className="w-5 h-5" />
          <span>{showUploadForm ? "Close Form" : "Add Document"}</span>
        </button>
      </div>

      {/* Upload Form */}
      {showUploadForm && (
        <form
          onSubmit={handleUpload}
          className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200 transition-all"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Select File</label>
              <input
                type="file"
                onChange={(e) => setSelectedFile(e.target.files[0])}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Custom File Name (optional)
              </label>
              <input
                type="text"
                placeholder="Enter custom file name"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Case ID (optional)</label>
              <input
                type="text"
                placeholder="Enter Case ID"
                value={caseId}
                onChange={(e) => setCaseId(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-5 bg-gradient-to-r from-blue-900 to-blue-800 text-white px-6 py-2.5 rounded-xl font-semibold hover:from-blue-800 hover:to-blue-700 shadow-md hover:shadow-lg transition-all"
          >
            Upload Document
          </button>
        </form>
      )}

      {/* Documents List */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-200">
        {documents.length === 0 ? (
          <p className="text-slate-500 text-center py-10">No documents uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {documents.map((d) => (
              <div
                key={d.id}
                className="p-5 border border-slate-200 rounded-xl hover:border-amber-400 hover:shadow-md transition-all"
              >
                <div className="flex items-center space-x-4 mb-3">
                  <FileText className="w-6 h-6 text-amber-600" />
                  <div>
                    <h4 className="font-semibold text-slate-800">{d.filename}</h4>
                    <p className="text-sm text-slate-600">Uploaded: {d.uploadedAt?.slice(0, 10)}</p>
                  </div>
                </div>
                <div className="flex justify-between mt-3">
                  <button
                    onClick={() => handleView(d.storagePath)}
                    className="flex items-center gap-1 text-blue-700 hover:underline"
                  >
                    <Eye className="w-4 h-4" /> View
                  </button>
                  <button
                    onClick={() => handleDownload(d.storagePath, d.filename)}
                    className="flex items-center gap-1 text-green-700 hover:underline"
                  >
                    <Download className="w-4 h-4" /> Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LegalAssistantDocuments;
