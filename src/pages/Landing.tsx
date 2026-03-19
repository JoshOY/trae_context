import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { BookOpen, Globe2, Sparkles, Target, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Landing() {
  const navigate = useNavigate();
  const login = useStore((state) => state.login);
  const user = useStore((state) => state.user);
  
  const [isLoginMode, setIsLoginMode] = useState(true);

  if (user) {
    navigate('/dashboard');
  }

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // 模拟登录/注册
    login({
      id: '1',
      name: 'Polyglot Learner',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      currentLanguage: 'en',
      level: 'Beginner',
      xp: 120,
      streak: 3,
      achievements: ['first_lesson']
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row font-sans">
      {/* 左侧/上方 宣传区 */}
      <div className="flex-1 bg-brand relative overflow-hidden flex flex-col justify-center p-12 text-white">
        {/* 背景装饰 */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-white rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-brand-light rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-lg mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-bold tracking-tight">Polyglot</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl font-extrabold leading-tight mb-6"
          >
            沉浸式语言学习<br/>触手可及
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-brand-light mb-12"
          >
            打破传统学习的枯燥，通过游戏化体验和互动式练习，轻松掌握英语、日语、韩语等主流语言。
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {[
              { icon: Globe2, title: "多语种支持", desc: "涵盖英、日、韩等" },
              { icon: Target, title: "分级课程", desc: "从零基础到精通" },
              { icon: Sparkles, title: "互动练习", desc: "听说读写全方位" },
              { icon: BookOpen, title: "成就激励", desc: "让学习像游戏一样" }
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="mt-1 p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm text-brand-light">{feature.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* 右侧/下方 登录注册区 */}
      <div className="w-full md:w-[480px] bg-white p-8 md:p-12 flex flex-col justify-center shadow-2xl z-10">
        <div className="max-w-sm w-full mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              {isLoginMode ? "欢迎回来" : "创建账号"}
            </h2>
            <p className="text-slate-500">
              {isLoginMode ? "继续你的语言学习之旅" : "开启你的多语种学习之旅"}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            {!isLoginMode && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">昵称</label>
                <input 
                  type="text" 
                  placeholder="请输入你的昵称"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                  required
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">邮箱</label>
              <input 
                type="email" 
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">密码</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full py-3 px-4 bg-brand hover:bg-brand-dark text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors group"
            >
              {isLoginMode ? "登录" : "注册"}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => setIsLoginMode(!isLoginMode)}
              className="text-sm text-brand hover:text-brand-dark font-medium transition-colors"
            >
              {isLoginMode ? "没有账号？点击注册" : "已有账号？点击登录"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
