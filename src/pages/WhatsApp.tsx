import React, { useState } from 'react';
import { MessageCircle, Send, Phone, Check, CheckCheck, Clock, Image, Paperclip, Smile, Link as LinkIcon, Copy, ExternalLink } from 'lucide-react';
import { Button, Card, Avatar, Input, Badge, Modal } from '../components/ui';
import toast from 'react-hot-toast';

interface Conversation {
  id: number;
  clientName: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  status: 'sent' | 'delivered' | 'read';
}

interface Message {
  id: number;
  text: string;
  sender: 'client' | 'business';
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
}

const WhatsApp: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1);
  const [messageText, setMessageText] = useState('');
  const [showBookingLinkModal, setShowBookingLinkModal] = useState(false);

  const conversations: Conversation[] = [
    {
      id: 1,
      clientName: 'Sarah Johnson',
      lastMessage: 'Thank you! See you tomorrow at 2 PM',
      timestamp: '10:30 AM',
      unreadCount: 0,
      status: 'read'
    },
    {
      id: 2,
      clientName: 'Emily Davis',
      lastMessage: 'Can I reschedule my appointment?',
      timestamp: '9:15 AM',
      unreadCount: 2,
      status: 'delivered'
    },
    {
      id: 3,
      clientName: 'Michael Chen',
      lastMessage: 'What time are you available on Friday?',
      timestamp: 'Yesterday',
      unreadCount: 1,
      status: 'delivered'
    },
    {
      id: 4,
      clientName: 'Amanda White',
      lastMessage: 'Perfect! Booked for next week',
      timestamp: 'Yesterday',
      unreadCount: 0,
      status: 'read'
    },
    {
      id: 5,
      clientName: 'Jessica Lee',
      lastMessage: 'Do you offer bridal packages?',
      timestamp: '2 days ago',
      unreadCount: 3,
      status: 'delivered'
    }
  ];

  const messages: Message[] = [
    {
      id: 1,
      text: 'Hi! I\'d like to book an appointment for a haircut',
      sender: 'client',
      timestamp: '10:15 AM',
      status: 'read'
    },
    {
      id: 2,
      text: 'Hello Sarah! I\'d be happy to help you. What day works best for you?',
      sender: 'business',
      timestamp: '10:17 AM',
      status: 'read'
    },
    {
      id: 3,
      text: 'Tomorrow afternoon would be great if you have availability',
      sender: 'client',
      timestamp: '10:18 AM',
      status: 'read'
    },
    {
      id: 4,
      text: 'Yes! We have slots at 2:00 PM and 3:30 PM tomorrow. Which one would you prefer?',
      sender: 'business',
      timestamp: '10:20 AM',
      status: 'read'
    },
    {
      id: 5,
      text: '2:00 PM works perfectly!',
      sender: 'client',
      timestamp: '10:22 AM',
      status: 'read'
    },
    {
      id: 6,
      text: 'Great! I\'ve booked you for tomorrow at 2:00 PM with Emily. You\'ll receive a confirmation shortly. Is there anything specific you\'d like done?',
      sender: 'business',
      timestamp: '10:25 AM',
      status: 'read'
    },
    {
      id: 7,
      text: 'Thank you! See you tomorrow at 2 PM',
      sender: 'client',
      timestamp: '10:30 AM',
      status: 'read'
    }
  ];

  const getStatusIcon = (status: string) => {
    if (status === 'read') return <CheckCheck className="w-4 h-4 text-blue-500" />;
    if (status === 'delivered') return <CheckCheck className="w-4 h-4 text-gray-400" />;
    return <Check className="w-4 h-4 text-gray-400" />;
  };

  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0);

  // Generate booking link
  const bookingLink = `${window.location.origin}/booking`;
  
  const copyBookingLink = () => {
    navigator.clipboard.writeText(bookingLink);
    toast.success('Booking link copied to clipboard!');
  };

  const sendBookingLink = () => {
    const selectedClient = conversations.find(c => c.id === selectedConversation);
    if (selectedClient) {
      // In a real app, this would send via WhatsApp API
      toast.success(`Booking link sent to ${selectedClient.clientName}!`);
      setShowBookingLinkModal(false);
    }
  };

  const openInNewTab = () => {
    window.open(bookingLink, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">WhatsApp Integration</h1>
          <p className="text-gray-600 mt-1">Manage client conversations</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="success" className="text-sm">
            Connected
          </Badge>
          <Button 
            variant="outline" 
            leftIcon={<LinkIcon className="w-4 h-4" />}
            onClick={() => setShowBookingLinkModal(true)}
          >
            Booking Link
          </Button>
          <Button variant="outline">
            Settings
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700 font-medium mb-1">Total Messages</p>
              <p className="text-3xl font-bold text-green-900">1,248</p>
              <p className="text-xs text-green-600 mt-1">This month</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary-700 font-medium mb-1">Unread</p>
              <p className="text-3xl font-bold text-primary-900">{totalUnread}</p>
              <p className="text-xs text-primary-600 mt-1">Pending responses</p>
            </div>
            <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700 font-medium mb-1">Avg Response</p>
              <p className="text-3xl font-bold text-blue-900">5m</p>
              <p className="text-xs text-blue-600 mt-1">Response time</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Send className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-700 font-medium mb-1">Bookings</p>
              <p className="text-3xl font-bold text-purple-900">156</p>
              <p className="text-xs text-purple-600 mt-1">Via WhatsApp</p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <Phone className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Chat Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <div className="mb-4">
            <Input placeholder="Search conversations..." />
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setSelectedConversation(conv.id)}
                className={`
                  p-3 rounded-lg cursor-pointer transition-all
                  ${selectedConversation === conv.id ? 'bg-primary-50 border-2 border-primary-200' : 'bg-gray-50 hover:bg-gray-100'}
                `}
              >
                <div className="flex items-start gap-3">
                  <Avatar alt={conv.clientName} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {conv.clientName}
                      </h3>
                      <span className="text-xs text-gray-500">{conv.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                  </div>
                  {conv.unreadCount > 0 && (
                    <div className="flex items-center justify-center w-6 h-6 bg-green-500 text-white text-xs font-bold rounded-full">
                      {conv.unreadCount}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Chat Window */}
        <Card className="lg:col-span-2">
          {selectedConversation ? (
            <div className="flex flex-col h-[600px]">
              {/* Chat Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <Avatar alt="Sarah Johnson" size="md" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Sarah Johnson</h3>
                    <p className="text-sm text-green-600">Online</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    View Profile
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowBookingLinkModal(true)}
                  >
                    Send Booking Link
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'business' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`
                        max-w-[70%] rounded-lg px-4 py-2
                        ${message.sender === 'business' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-100 text-gray-900'
                        }
                      `}
                    >
                      <p className="text-sm">{message.text}</p>
                      <div className="flex items-center justify-end gap-1 mt-1">
                        <span className={`text-xs ${message.sender === 'business' ? 'text-green-100' : 'text-gray-500'}`}>
                          {message.timestamp}
                        </span>
                        {message.sender === 'business' && getStatusIcon(message.status)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Smile className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Paperclip className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Image className="w-4 h-4" />
                  </Button>
                  <Input
                    placeholder="Type a message..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="flex-1"
                  />
                  <Button leftIcon={<Send className="w-4 h-4" />}>
                    Send
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-[600px] text-gray-500">
              Select a conversation to start messaging
            </div>
          )}
        </Card>
      </div>

      {/* Quick Templates */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Reply Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Appointment Confirmation', text: 'Your appointment is confirmed for...' },
            { title: 'Reminder', text: 'This is a reminder for your appointment...' },
            { title: 'Cancellation', text: 'We understand. Would you like to reschedule?' },
            { title: 'Thank You', text: 'Thank you for visiting us today!' },
            { title: 'Follow Up', text: 'How was your experience with us?' },
            { title: 'Promotion', text: 'Special offer just for you...' }
          ].map((template, index) => (
            <div
              key={index}
              className="p-3 border-2 border-gray-200 rounded-lg hover:border-green-300 hover:shadow-md transition-all cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-1">{template.title}</h3>
              <p className="text-sm text-gray-600">{template.text}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Booking Link Modal */}
      <Modal
        isOpen={showBookingLinkModal}
        onClose={() => setShowBookingLinkModal(false)}
        title="Share Booking Link"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Share this link with your clients to let them book appointments online through WhatsApp.
          </p>

          <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
            <div className="flex items-center justify-between gap-3">
              <code className="text-sm text-gray-800 break-all flex-1">{bookingLink}</code>
              <Button
                variant="outline"
                size="sm"
                onClick={copyBookingLink}
                leftIcon={<Copy className="w-4 h-4" />}
              >
                Copy
              </Button>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={openInNewTab}
              leftIcon={<ExternalLink className="w-4 h-4" />}
              className="flex-1"
            >
              Preview
            </Button>
            {selectedConversation && (
              <Button
                onClick={sendBookingLink}
                leftIcon={<MessageCircle className="w-4 h-4" />}
                className="flex-1"
              >
                Send to Client
              </Button>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">How to use:</h4>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>Copy the booking link</li>
              <li>Paste it in your WhatsApp chat with the client</li>
              <li>Client clicks the link to book online</li>
              <li>You receive the booking notification</li>
            </ol>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default WhatsApp;
