import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, Phone, Plus, Search, Tag } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: string;
  lastTouch: string;
  nextTask: string;
}

const INITIAL_CONTACTS: Contact[] = [
  {
    id: 'c-1',
    name: 'Sarah Jenkins',
    company: 'Apex Design Studio',
    email: 'sarah@apexdesign.co',
    phone: '+1 (555) 234-8901',
    status: 'Proposal Sent',
    lastTouch: 'Today, 10:15 AM',
    nextTask: 'Send revised quote PDF by 4 PM',
  },
  {
    id: 'c-2',
    name: 'Marcus Vance',
    company: 'Vance Logistics Ltd',
    email: 'marcus@vancelogistics.com',
    phone: '+1 (555) 892-1244',
    status: 'Active Deal ($18.5k)',
    lastTouch: 'Yesterday',
    nextTask: 'WhatsApp check-in on contract clause 4',
  },
  {
    id: 'c-3',
    name: 'Elena Rostova',
    company: 'Nordic Cloud Analytics',
    email: 'elena@nordicanalytics.io',
    phone: '+1 (555) 431-9082',
    status: 'Demo Completed',
    lastTouch: '2 days ago',
    nextTask: 'Schedule technical team onboarding',
  },
];

export const SimpleModePreview: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState<string>(INITIAL_CONTACTS[0].id);
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedContact = contacts.find((c) => c.id === selectedId) || contacts[0];

  const toggleTask = (id: string) => {
    setCompletedTasks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddSample = () => {
    const newContact: Contact = {
      id: `c-${Date.now()}`,
      name: 'David Zhao',
      company: 'Horizon Bio Labs',
      email: 'david@horizonbiolabs.com',
      phone: '+1 (555) 671-3320',
      status: 'Initial Discovery',
      lastTouch: 'Just now',
      nextTask: 'Send introductory one-pager',
    };
    setContacts((prev) => [newContact, ...prev]);
    setSelectedId(newContact.id);
  };

  return (
    <div className="w-full bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl overflow-hidden shadow-sm text-left">
      {/* Top Bar for Simple Mode */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#FFFFFF] border-b border-[#E4E4E7]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
          <span className="text-xs font-semibold tracking-wider uppercase text-[#180C2E]">Simple Mode</span>
          <span className="text-xs text-[#71717A] hidden sm:inline">· Focused Contact & Task Flow</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddSample}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#6D28D9] bg-[#F5F3FF] hover:bg-[#DDD6FE] border border-[#DDD6FE] rounded-lg transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Test Lead</span>
          </button>
          <span className="text-xs font-mono text-[#10B981] bg-[#ECFDF5] px-2 py-0.5 rounded border border-[#A7F3D0]">
            BYOS: Local Disk
          </span>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
        {/* Left Column: Contact List */}
        <div className="lg:col-span-5 border-r border-[#E4E4E7] bg-[#FFFFFF] p-3">
          <div className="relative mb-3">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
            <input
              type="text"
              placeholder="Search contacts or companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg kestrel-input text-[#09090B]"
            />
          </div>

          <div className="space-y-1.5">
            {filteredContacts.map((contact) => {
              const isSelected = contact.id === selectedId;
              return (
                <button
                  key={contact.id}
                  type="button"
                  onClick={() => setSelectedId(contact.id)}
                  className={`w-full text-left p-2.5 rounded-lg transition-all border ${
                    isSelected
                      ? 'bg-[#F5F3FF] border-[#6D28D9] text-[#180C2E] shadow-xs'
                      : 'bg-[#FFFFFF] border-transparent hover:bg-[#FAFAFA] hover:border-[#E4E4E7] text-[#09090B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-[#09090B] truncate">{contact.name}</span>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#FAFAFA] text-[#71717A] border border-[#E4E4E7] shrink-0">
                      {contact.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#71717A] truncate mb-1">{contact.company}</div>
                  <div className="flex items-center justify-between text-[10px] text-[#71717A]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#71717A]" />
                      {contact.lastTouch}
                    </span>
                    <span className="text-[#6D28D9] font-medium">1 task</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Contact Details & Tasks */}
        <div className="lg:col-span-7 p-4 bg-[#FAFAFA] flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E4E4E7]">
              <div>
                <h4 className="text-sm font-bold text-[#09090B]">{selectedContact.name}</h4>
                <p className="text-xs text-[#71717A]">{selectedContact.company}</p>
              </div>
              <span className="text-xs font-semibold text-[#10B981] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 rounded-full">
                {selectedContact.status}
              </span>
            </div>

            {/* Quick Actions Strip */}
            <div className="grid grid-cols-2 gap-2 my-3">
              <div className="flex items-center gap-2 p-2 bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg text-xs text-[#3F3F46] truncate">
                <Mail className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                <span className="truncate">{selectedContact.email}</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg text-xs text-[#3F3F46] truncate">
                <Phone className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                <span className="truncate">{selectedContact.phone}</span>
              </div>
            </div>

            {/* Next Steps / Task Card */}
            <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#09090B] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#6D28D9]" />
                  Active Next Step
                </span>
                <span className="text-[10px] text-[#71717A]">Due Today</span>
              </div>
              <div
                onClick={() => toggleTask(selectedContact.id)}
                className="flex items-start gap-2.5 p-2 rounded-md bg-[#FAFAFA] border border-[#E4E4E7] cursor-pointer hover:bg-[#F5F3FF] transition-colors"
              >
                <button
                  type="button"
                  aria-label="Toggle task completion"
                  className="mt-0.5 text-[#6D28D9]"
                >
                  <CheckCircle2
                    className={`w-4 h-4 ${
                      completedTasks[selectedContact.id]
                        ? 'text-[#10B981] fill-[#ECFDF5]'
                        : 'text-[#E4E4E7] hover:text-[#6D28D9]'
                    }`}
                  />
                </button>
                <div className="text-xs">
                  <span
                    className={
                      completedTasks[selectedContact.id]
                        ? 'line-through text-[#71717A]'
                        : 'text-[#09090B] font-medium'
                    }
                  >
                    {selectedContact.nextTask}
                  </span>
                  <p className="text-[10px] text-[#71717A] mt-0.5">
                    {completedTasks[selectedContact.id] ? 'Marked complete · Saved locally' : 'Click checkmark to complete'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="pt-3 border-t border-[#E4E4E7] flex items-center justify-between text-[11px] text-[#71717A]">
            <span>Fast, clean, zero clutter for solo founders & sales reps.</span>
            <span className="font-semibold text-[#6D28D9]">Zero training needed</span>
          </div>
        </div>
      </div>
    </div>
  );
};
