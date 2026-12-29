'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import client from '@/api/client';

export default function CaseDetailPage() {
  const router = useRouter();
  const params = useParams();
  const caseId = params.id as string;
  const { accessToken } = useAuthStore();
  const [caseData, setCaseData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!accessToken) {
      router.push('/login');
      return;
    }
    fetchCaseData();
  }, [accessToken, caseId]);

  const fetchCaseData = async () => {
    try {
      const response = await client.get(`/cases/${caseId}`);
      if (response.data?.success) {
        setCaseData(response.data.data);
      } else {
        setError('Failed to load case');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error loading case');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading case...</div>
      </div>
    );
  }

  if (error || !caseData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200">
          <div className="px-8 py-6">
            <button
              onClick={() => router.back()}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back
            </button>
          </div>
        </header>
        <main className="px-8 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
            {error || 'Case not found'}
          </div>
        </main>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      OPEN: 'bg-blue-100 text-blue-800',
      ACTIVE: 'bg-green-100 text-green-800',
      ON_HOLD: 'bg-yellow-100 text-yellow-800',
      PENDING_CLOSURE: 'bg-orange-100 text-orange-800',
      CLOSED: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="text-gray-600 hover:text-gray-900"
              >
                ← Back
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{caseData.title}</h1>
                <p className="text-gray-600 mt-1">{caseData.caseNumber}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusBadge(caseData.status)}`}>
                {caseData.status}
              </span>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Edit
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="px-8">
          <div className="flex gap-8">
            {['overview', 'documents', 'tasks', 'notes', 'history'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="px-8 py-8">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-3 gap-6">
            {/* Main Info */}
            <div className="col-span-2 space-y-6">
              {/* Description */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Description</h2>
                <p className="text-gray-700 whitespace-pre-wrap">
                  {caseData.description || 'No description provided'}
                </p>
              </div>

              {/* Case Information */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Case Information</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-600">Case Type</p>
                    <p className="text-lg font-medium text-gray-900">{caseData.caseType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Jurisdiction</p>
                    <p className="text-lg font-medium text-gray-900">{caseData.jurisdiction || 'Not specified'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Client ID</p>
                    <p className="text-lg font-medium text-gray-900">{caseData.clientId || 'Not specified'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Opposing Party</p>
                    <p className="text-lg font-medium text-gray-900">{caseData.opposingParty || 'Not specified'}</p>
                  </div>
                </div>
              </div>

              {/* Financial Information */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Financial Information</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-600">Estimated Value</p>
                    <p className="text-lg font-medium text-gray-900">
                      ZMW {caseData.estimatedValue ? parseFloat(caseData.estimatedValue).toLocaleString('en-ZM', { minimumFractionDigits: 2 }) : '0.00'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Amount Billed</p>
                    <p className="text-lg font-medium text-gray-900">
                      ZMW {caseData.billedAmount ? parseFloat(caseData.billedAmount).toLocaleString('en-ZM', { minimumFractionDigits: 2 }) : '0.00'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Info</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600">Priority</p>
                    <p className="text-lg font-medium text-gray-900">{caseData.priority}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Assigned To</p>
                    <p className="text-lg font-medium text-gray-900">
                      {caseData.assignedTo
                        ? `${caseData.assignedTo.firstName} ${caseData.assignedTo.lastName}`
                        : 'Unassigned'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Due Date</p>
                    <p className="text-lg font-medium text-gray-900">
                      {caseData.dueDate
                        ? new Date(caseData.dueDate).toLocaleDateString('en-ZM')
                        : 'Not set'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Opened</p>
                    <p className="text-lg font-medium text-gray-900">
                      {new Date(caseData.openedDate).toLocaleDateString('en-ZM')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Case Status Summary */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Status Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-blue-900">Documents</span>
                    <span className="text-lg font-bold text-blue-900">{caseData.documents?.length || 0}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium text-green-900">Tasks</span>
                    <span className="text-lg font-bold text-green-900">{caseData.tasks?.length || 0}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <span className="text-sm font-medium text-purple-900">Notes</span>
                    <span className="text-lg font-bold text-purple-900">{caseData.notes?.length || 0}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Documents</h2>
            {caseData.documents && caseData.documents.length > 0 ? (
              <div className="space-y-3">
                {caseData.documents.map((doc: any) => (
                  <div key={doc.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <p className="font-medium text-gray-900">{doc.fileName}</p>
                    <p className="text-sm text-gray-600">{doc.documentType}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No documents attached to this case</p>
            )}
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Tasks</h2>
            {caseData.tasks && caseData.tasks.length > 0 ? (
              <div className="space-y-3">
                {caseData.tasks.map((task: any) => (
                  <div key={task.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-gray-900">{task.title}</p>
                        <p className="text-sm text-gray-600">{task.description}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        task.status === 'COMPLETED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No tasks for this case</p>
            )}
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
            {caseData.notes && caseData.notes.length > 0 ? (
              <div className="space-y-3">
                {caseData.notes.map((note: any) => (
                  <div key={note.id} className="p-4 border border-gray-200 rounded-lg">
                    <p className="text-gray-700">{note.content}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(note.createdAt).toLocaleDateString('en-ZM')}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No notes for this case</p>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Case History</h2>
            {caseData.history && caseData.history.length > 0 ? (
              <div className="space-y-3">
                {caseData.history.map((entry: any) => (
                  <div key={entry.id} className="p-4 border border-gray-200 rounded-lg">
                    <p className="font-medium text-gray-900">{entry.action}</p>
                    {entry.fieldChanged && (
                      <p className="text-sm text-gray-600">
                        {entry.fieldChanged}: {entry.oldValue} → {entry.newValue}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(entry.createdAt).toLocaleDateString('en-ZM')}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No history for this case</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
