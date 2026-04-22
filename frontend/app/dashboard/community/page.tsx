'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

interface Community Post {
  id: number;
  author: string;
  avatar: string;
  content: string;
  type: 'text' | 'testimonial';
  timestamp: string;
  likes: number;
  comments: number;
  liked?: boolean;
}

const initialPosts: Community Post[] = [
  {
    id: 1,
    author: 'Marie Dupont',
    avatar: '👩‍🔬',
    content: 'Après 3 mois avec E-BILAN, mon bilan cardiovasculaire s\'est remarquablement amélioré! Grâce aux recommandations.',
    type: 'testimonial',
    timestamp: 'Hier',
    likes: 124,
    comments: 18,
  },
  {
    id: 2,
    author: 'Jean Martin',
    avatar: '👨‍💼',
    content: 'Quelqu\'un a-t-il un conseil pour améliorer la qualité du sommeil? Je ressens une fatigue chronique.',
    type: 'text',
    timestamp: 'Il y a 2 heures',
    likes: 34,
    comments: 12,
  },
  {
    id: 3,
    author: 'Sophie Bernard',
    avatar: '👩‍⚕️',
    content: 'Les recommandations d\'E-BILAN sur l\'alimentation m\'ont vraiment aidée. Merci à AFRIQUADIS! 🙏',
    type: 'testimonial',
    timestamp: 'Il y a 3 heures',
    likes: 256,
    comments: 34,
  },
];

export default function CommunityPage() {
  const [posts, setPosts] = useState<Community Post[]>(initialPosts);
  const [newPost, setNewPost] = useState('');

  const handlePostCreate = () => {
    if (!newPost.trim()) return;

    const post: Community Post = {
      id: posts.length + 1,
      author: 'Vous',
      avatar: '👤',
      content: newPost,
      type: 'text',
      timestamp: 'À l\'instant',
      likes: 0,
      comments: 0,
      liked: false,
    };

    setPosts([post, ...posts]);
    setNewPost('');
  };

  const toggleLike = (id: number) => {
    setPosts(
      posts.map((post) =>
        post.id === id
          ? {
              ...post,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
              liked: !post.liked,
            }
          : post
      )
    );
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-8 max-w-2xl"
      >
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-accent-500 mb-2">👥 Communauté E-BILAN</h1>
          <p className="text-gray-600">
            Partagez vos expériences, obtenez des conseils et construisez une communauté saine
          </p>
        </motion.div>

        {/* Create Post */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-2xl">👤</div>
            <div className="flex-1">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Partagez votre expérience ou posez une question..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                rows={3}
              />
              <div className="flex gap-3 mt-4 justify-end">
                <button
                  onClick={() => setNewPost('')}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Annuler
                </button>
                <button
                  onClick={handlePostCreate}
                  disabled={!newPost.trim()}
                  className="px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition disabled:opacity-50"
                >
                  Publier
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Posts Feed */}
        <div className="space-y-4">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-xl shadow-lg p-6 ${
                post.type === 'testimonial' ? 'bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-500' : 'bg-white'
              }`}
            >
              {/* Post Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex gap-3 flex-1">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-lg">
                    {post.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{post.author}</p>
                    <p className="text-xs text-gray-500">{post.timestamp}</p>
                  </div>
                </div>
                {post.type === 'testimonial' && <span className="text-xl">⭐ Témoignage</span>}
              </div>

              {/* Post Content */}
              <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>

              {/* Post Actions */}
              <div className="flex gap-6 border-t pt-4">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-2 transition ${
                    post.liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                  }`}
                >
                  <span>{post.liked ? '❤️' : '🤍'}</span>
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition">
                  <span>💬</span>
                  <span className="text-sm">{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition">
                  <span>📤</span>
                  <span className="text-sm">Partager</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
