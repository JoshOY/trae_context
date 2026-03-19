import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Star, CheckCircle, Book } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Course() {
  const [activeUnit, setActiveUnit] = useState(1);

  const units = [
    { id: 1, title: '基础问候', description: '学习如何打招呼和自我介绍', nodes: 5, completed: 5 },
    { id: 2, title: '餐厅点餐', description: '掌握常用的食物词汇和点餐句型', nodes: 6, completed: 2 },
    { id: 3, title: '问路与交通', description: '学习方向词汇和交通工具', nodes: 4, completed: 0 },
    { id: 4, title: '购物与砍价', description: '数字、货币和购物表达', nodes: 5, completed: 0, locked: true },
    { id: 5, title: '兴趣与爱好', description: '谈论你的业余生活', nodes: 4, completed: 0, locked: true },
  ];

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">学习路线图</h1>
        <p className="text-slate-500">一步一个脚印，从零基础到流利表达。</p>
      </div>

      <div className="space-y-12">
        {units.map((unit, unitIdx) => {
          const isLocked = unit.locked;
          const isActive = unit.id === activeUnit;
          
          return (
            <div key={unit.id} className="relative">
              {/* Unit Header */}
              <div className={`mb-6 p-6 rounded-3xl border-2 ${
                isActive ? 'border-brand bg-brand/5' : isLocked ? 'border-slate-100 bg-slate-50' : 'border-success bg-success/5'
              }`}>
                <div className="flex justify-between items-center mb-2">
                  <h2 className={`text-xl font-bold ${isLocked ? 'text-slate-400' : 'text-slate-900'}`}>
                    单元 {unit.id}: {unit.title}
                  </h2>
                  {isLocked ? (
                    <Lock className="w-5 h-5 text-slate-400" />
                  ) : unit.completed === unit.nodes ? (
                    <CheckCircle className="w-6 h-6 text-success" />
                  ) : null}
                </div>
                <p className={`${isLocked ? 'text-slate-400' : 'text-slate-600'}`}>{unit.description}</p>
              </div>

              {/* Path Nodes */}
              <div className="flex flex-col items-center gap-6 relative">
                {/* 连线 */}
                <div className={`absolute top-0 bottom-0 w-2 -z-10 rounded-full ${
                  isLocked ? 'bg-slate-200' : 'bg-slate-200'
                }`}>
                  {!isLocked && (
                    <div 
                      className="w-full bg-brand rounded-full transition-all duration-1000" 
                      style={{ height: `${(unit.completed / unit.nodes) * 100}%` }}
                    />
                  )}
                </div>

                {Array.from({ length: unit.nodes }).map((_, nodeIdx) => {
                  const isNodeCompleted = nodeIdx < unit.completed;
                  const isCurrentNode = nodeIdx === unit.completed && !isLocked;
                  const isNodeLocked = isLocked || nodeIdx > unit.completed;

                  let bgColor = 'bg-slate-200';
                  let icon = <Lock className="w-6 h-6 text-slate-400" />;

                  if (isNodeCompleted) {
                    bgColor = 'bg-success';
                    icon = <Star className="w-6 h-6 text-white" />;
                  } else if (isCurrentNode) {
                    bgColor = 'bg-brand';
                    icon = <Book className="w-6 h-6 text-white" />;
                  }

                  const offsetClass = nodeIdx % 2 === 0 ? '-translate-x-12' : 'translate-x-12';

                  return (
                    <motion.div
                      key={nodeIdx}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: nodeIdx * 0.1 }}
                      className={`relative z-10 ${offsetClass}`}
                    >
                      {isCurrentNode ? (
                        <Link to="/practice/vocabulary">
                          <motion.div 
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-brand/30 border-4 border-white cursor-pointer ${bgColor}`}
                          >
                            {icon}
                          </motion.div>
                        </Link>
                      ) : (
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center border-4 border-white shadow-sm ${bgColor}`}>
                          {icon}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
