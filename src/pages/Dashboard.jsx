import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  Clock, 
  CheckCircle2, 
  BookOpen, 
  Award,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import FocusGlass from '../components/FocusGlass';
import AcademicCard from '../components/AcademicCard';
import ProgressIndicator from '../components/ProgressIndicator';
import Button from '../components/Button';

const Dashboard = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const courses = [
    { name: 'Advanced Algorithms', progress: 75, color: 'primary' },
    { name: 'Database Management', progress: 92, color: 'secondary' },
    { name: 'Computer Networks', progress: 45, color: 'tertiary' },
  ];

  const deadlines = [
    { title: 'Project Proposal', subject: 'Data Ethics', time: 'Tomorrow, 11:59 PM', priority: 'High' },
    { title: 'Mid-term Quiz', subject: 'Machine Learning', time: 'Oct 24, 2:00 PM', priority: 'Medium' },
    { title: 'Case Study', subject: 'Cloud Computing', time: 'Oct 28, 5:00 PM', priority: 'Low' },
  ];

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-10 pb-12"
    >
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1 space-y-4">
          <motion.h2 variants={item} className="text-4xl font-display font-extrabold text-on-surface tracking-tight">
            Welcome back, Alex.
          </motion.h2>
          <motion.p variants={item} className="text-lg text-on-surface-variant max-w-lg leading-relaxed">
            You have <span className="text-primary font-bold">2 active deadlines</span> today. 
            Your overall academic progress is up <span className="text-secondary font-bold">12%</span> this month.
          </motion.p>
          <motion.div variants={item} className="flex gap-4 pt-2">
            <Button variant="primary">Start Study Session</Button>
            <Button variant="secondary">View Schedule</Button>
          </motion.div>
        </div>

        {/* Focus Glass Component */}
        <div className="w-full md:w-[400px]">
          <FocusGlass title="Current Priority">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-on-surface">Ethics in AI Final Essay</h3>
                  <p className="text-sm text-on-surface-variant mt-1 italic">Drafting Introduction & Methodology</p>
                </div>
              </div>
              
              <ProgressIndicator label="Session Progress" value={65} />
              
              <div className="flex items-center justify-between pt-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container-highest flex items-center justify-center text-[10px] font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-primary-container text-on-primary-container flex items-center justify-center text-[10px] font-bold">+2</div>
                </div>
                <span className="text-xs font-medium text-on-surface-variant flex items-center gap-1">
                  <Clock size={12} /> 45 mins remaining
                </span>
              </div>
            </div>
          </FocusGlass>
        </div>
      </section>

      {/* Grid Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Course Progress */}
        <AcademicCard 
          title="Active Courses" 
          subtitle="Real-time completion tracking"
          icon={BookOpen}
          className="lg:col-span-2"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
            <div className="space-y-6">
              {courses.map(course => (
                <div key={course.name} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span>{course.name}</span>
                    <span className="text-on-surface-variant">{course.progress}%</span>
                  </div>
                  <div className="h-2 bg-surface-container-low rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${course.progress}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full ${course.color === 'primary' ? 'bg-primary' : course.color === 'secondary' ? 'bg-secondary' : 'bg-tertiary'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-surface-container-low rounded-xl p-5 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center text-secondary shadow-sm">
                <Award size={32} />
              </div>
              <div>
                <h4 className="font-bold text-on-surface leading-tight">Achievement Unlocked</h4>
                <p className="text-xs text-on-surface-variant mt-1 italic">"7-Day Consistency Streak"</p>
              </div>
              <Button variant="ghost" className="text-xs py-1">View All Badges</Button>
            </div>
          </div>
        </AcademicCard>

        {/* Deadlines */}
        <AcademicCard 
          title="Upcoming" 
          subtitle="Academic deadlines"
          icon={Clock}
        >
          <div className="space-y-4 mt-2">
            {deadlines.map((deadline, idx) => (
              <div key={idx} className="group p-3 rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                    deadline.priority === 'High' ? 'bg-error/10 text-error' : 
                    deadline.priority === 'Medium' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
                  }`}>
                    {deadline.priority} Priority
                  </span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-on-surface-variant" />
                </div>
                <h4 className="font-bold text-on-surface text-sm">{deadline.title}</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">{deadline.subject} • {deadline.time}</p>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-4 text-sm">Open Calendar</Button>
          </div>
        </AcademicCard>

        {/* Stats Summary */}
        <AcademicCard 
          title="Learning Analytics" 
          icon={TrendingUp}
          className="lg:col-span-3"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-4">
            {[
              { label: 'GPA', value: '3.85', trend: '+0.15', icon: Award },
              { label: 'Study Hours', value: '128', trend: '+12%', icon: Clock },
              { label: 'Completion Rate', value: '84%', trend: '+5%', icon: CheckCircle2 },
              { label: 'Resource Views', value: '1.2k', trend: '+240', icon: TrendingUp },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <stat.icon size={14} />
                  <span className="text-xs font-medium uppercase tracking-wider">{stat.label}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-display font-extrabold">{stat.value}</span>
                  <span className="text-[10px] font-bold text-secondary">{stat.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </AcademicCard>
      </section>
    </motion.div>
  );
};

export default Dashboard;
