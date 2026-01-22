import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteFile, updateFileDescription, downloadFile, type FileData } from '../services/api';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1';

interface FilesTableProps {
  files: FileData[];
  onEdit?: (file: FileData) => void;
  onDelete?: (fileId: number) => void;
  onDownload?: (file: FileData) => void;
  apiBaseUrl?: string;
}

const FilesTable = ({ 
  files, 
  onEdit, 
  onDelete, 
  onDownload,
  apiBaseUrl = API_BASE_URL
}: FilesTableProps) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editDescription, setEditDescription] = useState('');
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteFile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
      alert('File deleted successfully');
      if (onDelete) {
        // Callback is handled by mutation
      }
    },
    onError: (error: Error) => {
      alert(`Failed to delete file: ${error.message}`);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ fileId, description }: { fileId: number; description: string }) =>
      updateFileDescription(fileId, description),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
      setEditingId(null);
      setEditDescription('');
      alert('File description updated successfully');
    },
    onError: (error: Error) => {
      alert(`Failed to update file: ${error.message}`);
    },
  });

  const downloadMutation = useMutation({
    mutationFn: ({ fileName, originalName }: { fileName: string; originalName: string }) =>
      downloadFile(fileName, originalName),
    onSuccess: () => {
      // Download handled automatically in the API function
    },
    onError: (error: Error) => {
      alert(`Failed to download file: ${error.message}`);
    },
  });

  const formatFileSize = (bytes: string): string => {
    const size = parseInt(bytes);
    if (size < 1024) return `${size} B`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isImage = (mimeType: string): boolean => {
    return mimeType.startsWith('image/');
  };

  const getImageUrl = (fileName: string): string => {
    return `${apiBaseUrl}/files/download/${fileName}`;
  };

  const handleEditClick = (file: FileData) => {
    setEditingId(file.id);
    setEditDescription(file.description);
    if (onEdit) {
      onEdit(file);
    }
  };

  const handleSaveEdit = async (fileId: number) => {
    updateMutation.mutate({ fileId, description: editDescription });
  };

  const handleDelete = (fileId: number) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      deleteMutation.mutate(fileId);
      if (onDelete) {
        onDelete(fileId);
      }
    }
  };

  const handleDownload = (file: FileData) => {
    if (onDownload) {
      onDownload(file);
    } else {
      downloadMutation.mutate({
        fileName: file.file_name,
        originalName: file.original_name,
      });
    }
  };

  if (!files || files.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No files found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Preview
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              File Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Size
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Type
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Description
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Created At
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {files.map((file) => (
            <tr key={file.id} className="hover:bg-gray-50 transition-colors">
              {/* Preview Column */}
              <td className="px-6 py-4 whitespace-nowrap">
                {isImage(file.mime_type) ? (
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200">
                    <img
                      src={getImageUrl(file.file_name)}
                      alt={file.original_name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="64" height="64"%3E%3Crect fill="%23e5e7eb" width="64" height="64"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%239ca3af" font-size="10"%3ENo Image%3C/text%3E%3C/svg%3E';
                      }}
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center border border-gray-200">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                )}
              </td>

              {/* File Name Column */}
              <td className="px-6 py-4">
                <div className="text-sm font-medium text-gray-900 truncate max-w-xs" title={file.original_name}>
                  {file.original_name}
                </div>
              </td>

              {/* Size Column */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">
                  {formatFileSize(file.file_size)}
                </div>
              </td>

              {/* Type Column */}
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                  {file.mime_type}
                </span>
              </td>

              {/* Description Column */}
              <td className="px-6 py-4">
                {editingId === file.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      autoFocus
                      disabled={updateMutation.isPending}
                    />
                    <button
                      onClick={() => handleSaveEdit(file.id)}
                      disabled={updateMutation.isPending}
                      className="px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {updateMutation.isPending ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(null);
                        setEditDescription('');
                      }}
                      disabled={updateMutation.isPending}
                      className="px-2 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 truncate max-w-xs" title={file.description}>
                    {file.description || 'No description'}
                  </div>
                )}
              </td>

              {/* Created At Column */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">
                  {formatDate(file.created_at)}
                </div>
              </td>

              {/* Actions Column */}
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEditClick(file)}
                    disabled={editingId === file.id || deleteMutation.isPending}
                    className="text-blue-600 hover:text-blue-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDownload(file)}
                    disabled={deleteMutation.isPending || updateMutation.isPending || downloadMutation.isPending}
                    className="text-green-600 hover:text-green-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title={downloadMutation.isPending ? 'Downloading...' : 'Download'}
                  >
                    {downloadMutation.isPending ? (
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(file.id)}
                    disabled={deleteMutation.isPending || updateMutation.isPending}
                    className="text-red-600 hover:text-red-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title={deleteMutation.isPending ? 'Deleting...' : 'Delete'}
                  >
                    {deleteMutation.isPending ? (
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    )}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FilesTable;
