'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

interface Message {
  id: number;
  sender: 'user' | 'support';
  content: string;
  timestamp: string;
}

export default function AssistancePage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'support',
      content: 'Bonjour! 👋 Bienvenue sur E-BILAN Chat. Comment pouvons-nous vous aider aujourd\'hui?',
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      sender: 'user',
      content: newMessage,
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMessage]);
    setNewMessage('');

    // Simulate support response
    setTimeout(() => {
      const supportMessage: Message = {
        id: messages.length + 2,
        sender: 'support',
        content: 'Merci pour votre message! Nous analysons votre demande. Un agent humain vous répondra sous peu. 💁‍♀️',
        timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, supportMessage]);
    }, 1000);
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col h-screen md:h-auto md:max-w-2xl"
      >
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-4xl font-bold text-accent-500 mb-2">💬 Chat Assistance</h1>
          <p className="text-gray-600">Support client 24/7 disponible pour répondre à vos questions</p>
        </motion.div>

        {/* Chat Container */}
        <div className="bg-white rounded-xl shadow-lg flex flex-col flex-1 md:max-h-96">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-primary-500 text-white rounded-br-none'
                      : 'bg-gray-100 text-gray-800 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-orange-100' : 'text-gray-500'}`}>
                    {message.timestamp}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t p-4 flex gap-3">
            <input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Écrivez votre message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <button
              onClick={handleSendMessage}
              className="px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition"
            >
              Envoyer
            </button>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <p className="font-semibold text-blue-900 mb-4">❓ Questions Fréquemment Posées</p>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• Comment créer mon premier bilan?</li>
            <li>• Comment télécharger mon rapport PDF?</li>
            <li>• Mes données sont-elles sécurisées?</li>
            <li>• Comment contacter le support médical?</li>
          </ul>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
