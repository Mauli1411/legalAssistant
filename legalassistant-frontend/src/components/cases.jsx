import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Plus,
  Calendar,
  User,
  FileText,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  Trash2,
  ChevronDown,
  Download,
} from "lucide-react";

const Cases = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch cases from backend for logged-in lawyer
  useEffect(() => {
    const fetchCases = async () => {
      try {
        const lawyerId = localStorage.getItem("lawyerId"); // stored after login
        if (!lawyerId) {
          console.error("Lawyer not logged in!");
          setLoading(false);
          return;
        }

        const response = await fetch(
          `http://localhost:8080/api/cases/lawyer/${lawyerId}`
        );
        const data = await response.json();
        setCases(data);
      } catch (error) {
        console.error("Error fetching cases:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
  }, []);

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

  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || c.status === filterStatus;
    const matchesPriority =
      filterPriority === "all" || c.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const CaseCard = ({ caseData }) => (
    <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono text-gray-500">
              {caseData.caseNumber}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[caseData.status]}`}
            >
              {caseData.status?.toUpperCase()}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium border ${priorityColors[caseData.priority]}`}
            >
              {caseData.priority?.toUpperCase()}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 text-lg mb-1">
            {caseData.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            {caseData.description || "No description available."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Client</p>
            <p className="font-medium text-gray-900">
              {caseData.clientName || "N/A"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <FileText className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Case Type</p>
            <p className="font-medium text-gray-900">
              {caseData.caseType || "N/A"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Next Hearing</p>
            <p className="font-medium text-gray-900">
              {caseData.nextHearing || "N/A"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Filed On</p>
            <p className="font-medium text-gray-900">
              {caseData.filingDate || "N/A"}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <FileText className="w-3 h-3" />
            {caseData.documents || 0} docs
          </span>
          <span>Updated {caseData.lastUpdated || "—"}</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedCase(caseData)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            <Edit className="w-4 h-4" />
          </button>
          <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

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
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {caseData.title}
          </h3>
          <p className="text-gray-700 mb-6">{caseData.description}</p>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-500 mb-3">
                Case Information
              </h4>
              <p className="text-sm text-gray-700">
                <strong>Client:</strong> {caseData.clientName}
              </p>
              <p className="text-sm text-gray-700">
                <strong>Type:</strong> {caseData.caseType}
              </p>
              <p className="text-sm text-gray-700">
                <strong>Court:</strong> {caseData.courtName}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-500 mb-3">
                Timeline
              </h4>
              <p className="text-sm text-gray-700">
                <strong>Filed:</strong> {caseData.filingDate}
              </p>
              <p className="text-sm text-gray-700">
                <strong>Next Hearing:</strong> {caseData.nextHearing}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Loading cases...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Cases</h1>
              <p className="text-gray-600 mt-1">Manage your legal cases</p>
            </div>
            <button
              onClick={() => (window.location.href = "/cases/new")}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add New Case
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search cases by number, title, or client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <Filter className="w-5 h-5" />
              Filters
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  showFilters ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="closed">Closed</option>
                </select>

                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Priority</option>
                  <option value="urgent">Urgent</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="date">Filing Date</option>
                  <option value="hearing">Next Hearing</option>
                  <option value="client">Client Name</option>
                  <option value="priority">Priority</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Cases Grid */}
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
        {filteredCases.length > 0 ? (
          filteredCases.map((caseData) => (
            <CaseCard key={caseData.id} caseData={caseData} />
          ))
        ) : (
          <div className="bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200 p-12 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No cases found
            </h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}
      </div>

      {selectedCase && (
        <CaseDetailsModal
          caseData={selectedCase}
          onClose={() => setSelectedCase(null)}
        />
      )}
    </div>
  );
};

export default Cases;
