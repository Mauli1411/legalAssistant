// src/components/LegalAssistantAddCase.jsx
// // src/components/LegalAssistantAddCase.jsx
import React, { useEffect, useState } from "react";
import {
  Briefcase,
  FileText,
  Upload,
  X,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

/**
 * Props:
 *   onSuccess: function called after case created (used by parent to refresh list & close form)
 */
export default function LegalAssistantAddCase({ onSuccess }) {
  const [caseData, setCaseData] = useState({
    caseTitle: "",
    caseNumber: "",
    caseType: "",
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    opposingParty: "",
    courtName: "",
    judge: "",
    filingDate: "",
    hearingDate: "",
    caseValue: "",
    priority: "medium",
    status: "active",
    description: "",
  });

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(false);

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
          setCurrentUser(data);
        }
      } catch (err) {
        console.error("fetch user", err);
      }
    };
    fetchUser();
  }, []);

  const handleInputChange = (field, value) =>
    setCaseData((p) => ({ ...p, [field]: value }));

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles((prev) => [...prev, ...files]);
    e.target.value = "";
  };

  const removeFile = (index) =>
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));

  const caseTypes = [
    "Civil Litigation",
    "Criminal Defense",
    "Corporate Law",
    "Family Law",
    "Real Estate",
    "Employment Law",
    "Intellectual Property",
    "Tax Law",
    "Immigration",
    "Personal Injury",
  ];

  const priorities = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
    { value: "urgent", label: "Urgent" },
  ];

  const handleSubmit = async () => {
    if (!currentUser) {
      alert("You must be logged in to add a case.");
      return;
    }
    if (!caseData.caseTitle || !caseData.caseNumber || !caseData.caseType) {
      alert("Please fill required fields: Case Title, Case Number and Case Type.");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const lawyerEmail = localStorage.getItem("email") || currentUser.email;

      // create case (backend expects lawyerEmail as query param in your earlier code)
      const createRes = await fetch(
        `http://localhost:8080/api/cases?lawyerEmail=${encodeURIComponent(
          lawyerEmail
        )}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            // map fields to backend CaseEntity shape (adjust keys if backend expects different names)
            title: caseData.caseTitle,
            caseNumber: caseData.caseNumber,
            caseType: caseData.caseType,
            clientName: caseData.clientName,
            clientEmail: caseData.clientEmail,
            clientPhone: caseData.clientPhone,
            opposingParty: caseData.opposingParty,
            courtName: caseData.courtName,
            judge: caseData.judge,
            filingDate: caseData.filingDate,
            hearingDate: caseData.hearingDate,
            caseValue: caseData.caseValue,
            priority: caseData.priority,
            status: caseData.status,
            description: caseData.description,
          }),
        }
      );

      if (!createRes.ok) {
        const txt = await createRes.text();
        throw new Error(txt || "Create case failed");
      }

      const created = await createRes.json();
      const caseId = created.id || created.caseId || created.case_id;

      // upload files (if any)
      if (uploadedFiles.length > 0 && caseId) {
        for (const file of uploadedFiles) {
          const form = new FormData();
          form.append("file", file);
          const uploadRes = await fetch(
            `http://localhost:8080/api/cases/${caseId}/upload`,
            {
              method: "POST",
              headers: { Authorization: `Bearer ${token}` },
              body: form,
            }
          );
          if (!uploadRes.ok) {
            console.warn("file upload failed:", file.name);
          }
        }
      }

      alert("Case created successfully!");
      // notify parent (refresh list + close add form)
      if (onSuccess) onSuccess();
      // reset form
      setCaseData({
        caseTitle: "",
        caseNumber: "",
        caseType: "",
        clientName: "",
        clientEmail: "",
        clientPhone: "",
        opposingParty: "",
        courtName: "",
        judge: "",
        filingDate: "",
        hearingDate: "",
        caseValue: "",
        priority: "medium",
        status: "active",
        description: "",
      });
      setUploadedFiles([]);
    } catch (err) {
      console.error(err);
      alert("Error creating case: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Case info block */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Briefcase className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900">Case Information</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Case Title <span className="text-red-500">*</span>
            </label>
            <input
              value={caseData.caseTitle}
              onChange={(e) => handleInputChange("caseTitle", e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
              placeholder="Enter case title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Case Number <span className="text-red-500">*</span>
            </label>
            <input
              value={caseData.caseNumber}
              onChange={(e) => handleInputChange("caseNumber", e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
              placeholder="e.g., 2025-CV-12345"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Case Type <span className="text-red-500">*</span>
            </label>
            <select
              value={caseData.caseType}
              onChange={(e) => handleInputChange("caseType", e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
            >
              <option value="">Select case type</option>
              {caseTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
            <select
              value={caseData.priority}
              onChange={(e) => handleInputChange("priority", e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
            >
              {priorities.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
          <textarea
            value={caseData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            rows="3"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none resize-none"
            placeholder="Brief summary..."
          ></textarea>
        </div>
      </div>

      {/* File upload */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-amber-100 p-2 rounded-lg">
            <FileText className="w-5 h-5 text-amber-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900">Upload Documents</h3>
        </div>

        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-amber-500 transition-colors">
          <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-600 mb-2">Drag and drop files here, or click to browse</p>

          <input id="file-upload" type="file" multiple onChange={handleFileUpload} className="hidden" />
          <label htmlFor="file-upload" className="inline-block px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 cursor-pointer transition-colors">
            Select Files
          </label>
        </div>

        {uploadedFiles.length > 0 && (
          <div className="mt-6 space-y-3">
            {uploadedFiles.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-slate-900 text-sm">{file.name}</p>
                    <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                </div>
                <button onClick={() => removeFile(idx)} className="text-red-500 hover:text-red-700"><X className="w-5 h-5" /></button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center space-x-2 text-sm text-slate-600">
          <AlertCircle className="w-5 h-5" />
          <span>All fields marked with * are required</span>
        </div>
        <div className="flex space-x-3">
          <button onClick={handleSubmit} disabled={loading} className="px-6 py-2 bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-lg hover:from-blue-800 hover:to-blue-700 transition-all shadow-lg flex items-center space-x-2">
            <CheckCircle className="w-5 h-5" />
            <span>{loading ? "Saving..." : "Add Case"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
