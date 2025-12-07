"use client";

import * as React from 'react';
import { Search, MapPin } from 'lucide-react';

interface QuestInputProps {
  onScout: (start: string, end: string) => void;
  isLoading?: boolean;
}

const QuestInput: React.FC<QuestInputProps> = ({ onScout, isLoading }) => {
  const [start, setStart] = React.useState('');
  const [end, setEnd] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (start && end) {
      onScout(start, end);
    }
  };

  return (
    <div className="bg-background/95 backdrop-blur-sm p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-xl w-full max-w-md">
      <h2 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2">
        <MapPin className="w-6 h-6" />
        Start Your Quest
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="start" className="text-sm font-medium text-gray-500 dark:text-gray-400">Start Point</label>
          <div className="relative">
            <input
              id="start"
              type="text"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              placeholder="e.g. Chicago Architecture Center"
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              required
            />
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="end" className="text-sm font-medium text-gray-500 dark:text-gray-400">Destination</label>
          <div className="relative">
            <input
              id="end"
              type="text"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              placeholder="e.g. Chinatown Square"
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              required
            />
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-red-700 text-primary-foreground font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="animate-pulse">Scouting...</span>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Scout Route
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default QuestInput;
