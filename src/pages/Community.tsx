import { motion } from 'framer-motion';
import { MessageCircle, Heart, Share2, Award, Trophy } from 'lucide-react';

const posts = [
  {
    id: 1,
    author: 'Sakura Learner',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sakura',
    content: '今天终于完成了基础日语的所有课程！开心~ 🎌 接下来要开始练习口语了，有没有小伙伴一起组队练习的？',
    likes: 24,
    comments: 5,
    time: '2小时前'
  },
  {
    id: 2,
    author: 'English Master',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jack',
    content: '分享一个记单词的小技巧：把新单词和自己熟悉的事物联系起来，或者造一个荒谬的句子，记忆效果翻倍！🧠✨',
    likes: 156,
    comments: 18,
    time: '5小时前'
  }
];

const leaderboard = [
  { rank: 1, name: 'Alex', xp: 12500, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { rank: 2, name: 'Emma', xp: 11200, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
  { rank: 3, name: 'David', xp: 9800, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David' },
];

export default function Community() {
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto pb-24 flex flex-col lg:flex-row gap-8">
      {/* 左侧动态 */}
      <div className="flex-1 space-y-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">社区交流</h1>
            <p className="text-slate-500">与全球学习者分享你的经验</p>
          </div>
          <button className="px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brand-dark transition-colors">
            发动态
          </button>
        </div>

        {posts.map((post, idx) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
          >
            <div className="flex items-center gap-4 mb-4">
              <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full bg-slate-100" />
              <div>
                <h3 className="font-bold text-slate-900">{post.author}</h3>
                <p className="text-sm text-slate-500">{post.time}</p>
              </div>
            </div>
            <p className="text-slate-700 leading-relaxed mb-6">{post.content}</p>
            <div className="flex items-center gap-6 text-slate-500 border-t border-slate-50 pt-4">
              <button className="flex items-center gap-2 hover:text-brand transition-colors">
                <Heart className="w-5 h-5" />
                <span>{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 hover:text-brand transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span>{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 hover:text-brand transition-colors ml-auto">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 右侧排行榜 */}
      <div className="w-full lg:w-80 space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center text-warning">
              <Trophy className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">本周排行榜</h2>
          </div>
          
          <div className="space-y-4">
            {leaderboard.map((user) => (
              <div key={user.rank} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                <span className={`text-lg font-bold w-6 text-center ${
                  user.rank === 1 ? 'text-warning' : 
                  user.rank === 2 ? 'text-slate-400' : 
                  user.rank === 3 ? 'text-amber-600' : 'text-slate-300'
                }`}>
                  {user.rank}
                </span>
                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full bg-slate-100" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-900 truncate">{user.name}</h4>
                  <p className="text-xs text-brand font-medium">{user.xp} XP</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-brand to-brand-light p-6 rounded-3xl text-white shadow-lg shadow-brand/20">
          <Award className="w-8 h-8 mb-4 text-brand-100" />
          <h3 className="font-bold text-lg mb-2">周末挑战赛</h3>
          <p className="text-sm text-brand-100 mb-4">完成3个单元即可获得"周末战士"限量徽章！</p>
          <button className="w-full py-2 bg-white text-brand rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors">
            立即参与
          </button>
        </div>
      </div>
    </div>
  );
}
