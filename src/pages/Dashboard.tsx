import { useStore } from '../store';
import { motion } from 'framer-motion';
import { Flame, Trophy, Play, Star, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const user = useStore((state) => state.user);

  const stats = [
    { icon: Flame, label: '连续打卡', value: `${user?.streak || 0} 天`, color: 'text-warning', bg: 'bg-warning/10' },
    { icon: Trophy, label: '总经验值', value: `${user?.xp || 0} XP`, color: 'text-brand', bg: 'bg-brand/10' },
    { icon: Star, label: '获得成就', value: `${user?.achievements?.length || 0} 个`, color: 'text-success', bg: 'bg-success/10' },
  ];

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8 pb-24">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-slate-900 mb-2"
          >
            你好, {user?.name}! 👋
          </motion.h1>
          <p className="text-slate-500">准备好今天的学习了吗？</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5"
          >
            <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center`}>
              <stat.icon className={`w-7 h-7 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Action Area */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-brand to-brand-light p-8 rounded-[2rem] text-white relative overflow-hidden shadow-lg shadow-brand/20"
          >
            <div className="absolute right-0 bottom-0 opacity-20 pointer-events-none transform translate-x-1/4 translate-y-1/4">
              <Play className="w-64 h-64" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-block px-3 py-1 bg-white/20 rounded-lg text-sm font-medium backdrop-blur-sm mb-4">
                当前目标
              </div>
              <h2 className="text-3xl font-bold mb-2">基础英语 - 单元 3</h2>
              <p className="text-brand-100 mb-8 max-w-md">
                学习如何在餐厅点餐，掌握实用的日常交流词汇和句型。
              </p>
              
              <Link 
                to="/practice/vocabulary"
                className="inline-flex items-center gap-2 bg-white text-brand px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors shadow-sm"
              >
                <Play className="w-5 h-5 fill-current" />
                继续学习
              </Link>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { path: '/practice/vocabulary', label: '单词记忆', color: 'bg-blue-500' },
              { path: '/practice/grammar', label: '语法练习', color: 'bg-purple-500' },
              { path: '/practice/speaking', label: '口语跟读', color: 'bg-green-500' },
              { path: '/practice/listening', label: '听力训练', color: 'bg-orange-500' },
            ].map((action, idx) => (
              <Link key={idx} to={action.path}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${action.color} p-4 rounded-2xl text-white text-center shadow-sm cursor-pointer h-full flex flex-col justify-center min-h-[100px]`}
                >
                  <span className="font-semibold">{action.label}</span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand" />
              本周学习
            </h3>
            <div className="flex justify-between items-end h-32">
              {['一', '二', '三', '四', '五', '六', '日'].map((day, idx) => {
                const height = Math.max(20, Math.random() * 100);
                const isToday = idx === new Date().getDay() - 1;
                return (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <div className="w-8 bg-slate-100 rounded-full overflow-hidden flex flex-col justify-end h-24">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        className={`w-full ${isToday ? 'bg-brand' : 'bg-brand/40'} rounded-full`}
                      />
                    </div>
                    <span className={`text-xs ${isToday ? 'font-bold text-brand' : 'text-slate-400'}`}>
                      {day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
