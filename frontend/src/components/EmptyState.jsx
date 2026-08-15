import { Inbox } from 'lucide-react';

export default function EmptyState({ message = 'No data found.', icon: Icon = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
      <Icon className="w-12 h-12 opacity-50" />
      <p>{message}</p>
    </div>
  );
}
