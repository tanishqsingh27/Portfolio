import { useCallback, useEffect, useState } from 'react';
import { Check, MailOpen, Trash2 } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import EmptyState from '../../components/EmptyState';
import LoadingSpinner from '../../components/LoadingSpinner';
import { deleteMessage, getMessages, markMessageRead } from '../../services/api';
import { getApiErrorMessage } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const loadMessages = useCallback(async () => {
    try {
      const { data } = await getMessages();
      setMessages(data);
    } catch (error) {
      showToast(getApiErrorMessage(error, 'Unable to load messages.'), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { loadMessages(); }, [loadMessages]);

  const setRead = async (message) => {
    try {
      await markMessageRead(message.id, !message.read);
      setMessages((items) => items.map((item) => item.id === message.id ? { ...item, read: !item.read } : item));
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await deleteMessage(id);
      setMessages((items) => items.filter((item) => item.id !== id));
      showToast('Message deleted');
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  };

  return (
    <AdminLayout title="Messages">
      {loading ? <LoadingSpinner message="Loading messages..." /> : messages.length === 0 ? (
        <EmptyState message="No messages yet. New contact-form messages will appear here." />
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <article key={message.id} className={`admin-card ${message.read ? '' : 'border-indigo-200 bg-indigo-50/30'}`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{message.subject}</h3>
                    {!message.read && <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700">New</span>}
                  </div>
                  <p className="mt-1 text-sm text-gray-500">From <a className="text-indigo-600 hover:underline" href={`mailto:${message.email}`}>{message.name} ({message.email})</a></p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => setRead(message)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-indigo-600" title={message.read ? 'Mark unread' : 'Mark read'}>
                    {message.read ? <MailOpen size={18} /> : <Check size={18} />}
                  </button>
                  <button onClick={() => remove(message.id)} className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600" title="Delete message">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-gray-700">{message.message}</p>
            </article>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
