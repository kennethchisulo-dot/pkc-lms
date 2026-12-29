'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import client from '@/api/client';
import Link from 'next/link';

export default function DocumentsPage() {
  const router = useRouter();
  const { accessToken } = useAuthStore();
  const [documents, setDocuments] = useState([]);
  const [stats, setStats] = useState({
    totalDocuments: 0,
    documentsThisMonth: 0,
    totalStorageUsedBytes: 0,
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    if (!accessToken) {
      router.push('/login');
      return;
    }
    fetchData();
  }, [accessToken]);

  const fetchData = async () => {
    try {
      const [docsRes, statsRes] = await Promise.all([
        client.get('/documents'),
        client.get('/documents/stats/overview'),
      ]);

      setDocuments(docsRes.data?.data || []);
      setStats(statsRes.data?.data || stats);
    } catch (error) {
      console.error('Failed to fetch documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const getDocumentIcon = (fileType: string) => {
    const type = fileType.toLowerCase();
    if (type.includes('pdf')) return '📄';
    if (type.includes('image')) return '🖼️';
    if (type.includes('word')) return '📝';
    if (type.includes('sheet')) return '📊';
    return '📎';
  };

  const getDocumentColor = (documentType: string) => {
    const colors: Record<string, string> = {
      'CONTRACT': 'bg-blue-100 text-blue-800',
      'AGREEMENT': 'bg-purple-100 text-purple-800',
      'EVIDENCE': 'bg-green-100 text-green-800',
      'CORRESPONDENCE': 'bg-yellow-100 text-yellow-800',
      'COURT_FILING': 'bg-red-100 text-red-800',
      'OTHER': 'bg-gray-100 text-gray-800',
    };
    return colors[documentType] || 'bg-gray-100 text-gray-800';
  };

  const filteredDocuments = documents.filter((doc: any) => {
    const matchesSearch = doc.fileName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || doc.documentType === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Documents</h1>
              <p className="text-gray-600 mt-1">Manage legal documents and files</p>
            </div>
            <Link
              href="/documents/upload"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              + Upload Document
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
            <p className="text-gray-500 text-sm font-medium">Total Documents</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalDocuments}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <p className="text-gray-500 text-sm font-medium">This Month</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.documentsThisMonth}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
            <p className="text-gray-500 text-sm font-medium">Total Storage Used</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {formatBytes(stats.totalStorageUsedBytes)}
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search documents by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterType === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              All Types
            </button>
            <button
              onClick={() => setFilterType('CONTRACT')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterType === 'CONTRACT'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Contracts
            </button>
            <button
              onClick={() => setFilterType('EVIDENCE')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterType === 'EVIDENCE'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Evidence
            </button>
            <button
              onClick={() => setFilterType('COURT_FILING')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterType === 'COURT_FILING'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Court Filings
            </button>
          </div>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full text-center text-gray-500 py-8">Loading documents...</div>
          ) : filteredDocuments.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 py-8">
              {searchTerm ? 'No documents match your search' : 'No documents uploaded yet'}
            </div>
          ) : (
            filteredDocuments.map((doc: any) => (
              <div key={doc.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{getDocumentIcon(doc.fileType)}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">{doc.fileName}</h3>
                    <p className="text-sm text-gray-600 mt-1">{formatBytes(doc.fileSize)}</p>
                    <div className="flex gap-2 mt-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getDocumentColor(doc.documentType)}`}>
                        {doc.documentType}
                      </span>
                      <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
                        {doc.fileType}
                      </span>
                    </div>
                    {doc.description && (
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2">{doc.description}</p>
                    )}
                    <p className="text-xs text-gray-400 mt-3">
                      {new Date(doc.uploadedAt).toLocaleDateString('en-ZM', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 px-3 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded border border-blue-200">
                    Download
                  </button>
                  <button className="flex-1 px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-50 rounded border border-red-200">
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
