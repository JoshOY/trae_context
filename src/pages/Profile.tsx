import { useStore } from '../store';
import { motion } from 'framer-motion';
import { Award, Star, Flame, Settings, LogOut } from 'lucide-react';

export default function Profile() {
  const { user, logout } = useStore();

  const allAchievements = [
    { id: 'first_lesson', title: '初学乍练', desc: '完成第一节课', icon: '🌱' },
    { id: 'streak_3', title: '三日之约', desc: '连续学习3天', icon: '🔥' },
    { id: 'vocab_master', title: '词汇大师', desc: '掌握100个单词', icon: '🧠' },
    { id: 'perfect_score', title: '满分过关', desc: '练习全对', icon: '⭐' },
    { id: 'night_owl', title: '夜猫子', desc: '在深夜完成学习', icon: '🦉' },
    { id: 'social_butterfly', title: '社交达人', desc: '在社区发布首条动态', icon: '🦋' },
  ];

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto pb-24 space-y-8">
      {/* 个人资料卡片 */}
      <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="relative">
          <img 
            src={user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=fallback"} 
            alt="Avatar" 
            className="w-32 h-32 rounded-full border-4 border-white shadow-xl bg-slate-50"
          />
          <div className="absolute bottom-0 right-0 w-10 h-10 bg-brand text-white rounded-full flex items-center justify-center border-4 border-white shadow-sm">
            <Star className="w-5 h-5" />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left z-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{user?.name}</h1>
          <p className="text-slate-500 mb-6">当前语言: {user?.currentLanguage === 'en' ? '英语' : user?.currentLanguage === 'ja' ? '日语' : '韩语'} • 等级: {user?.level}</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="px-4 py-2 bg-brand/10 text-brand rounded-xl font-semibold flex items-center gap-2">
              <Award className="w-5 h-5" />
              {user?.xp} XP
            </div>
            <div className="px-4 py-2 bg-warning/10 text-warning rounded-xl font-semibold flex items-center gap-2">
              <Flame className="w-5 h-5" />
              连续 {user?.streak} 天
            </div>
          </div>
        </div>

        <div className="flex gap-3 z-10">
          <button className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors">
            <Settings className="w-6 h-6" />
          </button>
          <button onClick={logout} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors">
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* 成就墙 */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-6">成就墙</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {allAchievements.map((achievement, idx) => {
            const isUnlocked = user?.achievements.includes(achievement.id);
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className={`p-6 rounded-3xl border text-center flex flex-col items-center gap-3 transition-all ${
                  isUnlocked 
                    ? 'bg-white border-slate-100 shadow-sm' 
                    : 'bg-slate-50 border-transparent opacity-60 grayscale'
                }`}
              >
                <div className={`text-4xl w-16 h-16 rounded-full flex items-center justify-center mb-2 ${
                  isUnlocked ? 'bg-brand/10' : 'bg-slate-200'
                }`}>
                  {achievement.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{achievement.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{achievement.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
