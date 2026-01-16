'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Trash2, Mail, Calendar } from 'lucide-react';
import { Tables } from '@/database.types';

type Message = Tables<'contact_messages'>;

export default function MessagesAdmin() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    fetchMessages();
  }, []);

  async function fetchMessages() {
    const { data } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
    if (data) setMessages(data);
    setLoading(false);
  }

  async function deleteMessage(id: string) {
    if (confirm('Are you sure?')) {
      await supabase.from('contact_messages').delete().eq('id', id);
      fetchMessages();
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Contact Messages</h1>
      <div className="space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg">{msg.name}</h3>
                <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                  <span className="flex items-center gap-1"><Mail size={14} /> {msg.email}</span>
                  <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(msg.created_at!).toLocaleDateString()}</span>
                </div>
              </div>
              <button 
                onClick={() => deleteMessage(msg.id)}
                className="p-2 text-slate-400 hover:text-red-600 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl">{msg.message}</p>
          </div>
        ))}
        {messages.length === 0 && !loading && (
          <div className="text-center py-12 text-slate-500">No messages yet.</div>
        )}
      </div>
    </div>
  );
}
