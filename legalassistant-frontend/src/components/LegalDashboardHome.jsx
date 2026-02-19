import React from "react";
import { Scale, Gavel, FileText, Brain, BookOpen, Clock, Shield } from "lucide-react";

const LegalDashboardHome = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Welcome to <span className="text-amber-400">LegalAI Dashboard</span>
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed">
                Your unified workspace for managing cases, documents, meetings, and AI-powered legal research — all in one intelligent platform.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="bg-amber-600 p-2 rounded-lg">
                      <Gavel className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Case Tracking</p>
                      <p className="text-sm text-slate-300">Manage active cases</p>
                    </div>
                  </div>
                  <span className="text-green-400 font-semibold">Active</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-600 p-2 rounded-lg">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Documents</p>
                      <p className="text-sm text-slate-300">Upload & organize files</p>
                    </div>
                  </div>
                  <span className="text-amber-400 font-semibold">Updated</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="bg-purple-600 p-2 rounded-lg">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">AI Assistant</p>
                      <p className="text-sm text-slate-300">Ready to help anytime</p>
                    </div>
                  </div>
                  <div className="animate-pulse w-2 h-2 bg-green-400 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Summary */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-slate-800 mb-12">All-in-One Legal Management</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Gavel,
                title: "Case Management",
                desc: "Track case progress, deadlines, and hearings with ease.",
                color: "bg-amber-500"
              },
              {
                icon: FileText,
                title: "Document Management",
                desc: "Securely store and access all client and case documents.",
                color: "bg-blue-600"
              },
              {
                icon: Clock,
                title: "Meeting Scheduler",
                desc: "Plan and manage your legal appointments seamlessly.",
                color: "bg-green-600"
              },
              {
                icon: Brain,
                title: "AI Legal Assistant",
                desc: "Get instant legal insights and document summaries.",
                color: "bg-purple-600"
              },
              {
                icon: BookOpen,
                title: "Legal Research",
                desc: "Find case laws and references faster using AI-powered search.",
                color: "bg-indigo-500"
              },
              {
                icon: Shield,
                title: "Data Security",
                desc: "Bank-grade encryption ensures full data confidentiality.",
                color: "bg-red-600"
              },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-slate-50 p-8 rounded-xl shadow-md border border-slate-200 hover:shadow-xl transition"
              >
                <div className={`${f.color} w-14 h-14 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <f.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">{f.title}</h3>
                <p className="text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LegalDashboardHome;
