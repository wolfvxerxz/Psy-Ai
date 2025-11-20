import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { TechBadge, Reveal, CornerBorder } from './UI';
import { motion } from 'framer-motion';
import { Zap, TrendingDown, Clock, AlertTriangle, Activity, Terminal } from 'lucide-react';

// Radar Data - Multi-axis performance metrics
const RADAR_DATA = [
  { subject: 'VELOCITY', A: 120, fullMark: 150 },
  { subject: 'PRECISION', A: 145, fullMark: 150 },
  { subject: 'UPTIME', A: 150, fullMark: 150 },
  { subject: 'SAFETY', A: 130, fullMark: 150 },
  { subject: 'LEARNING', A: 110, fullMark: 150 },
  { subject: 'POWER', A: 140, fullMark: 150 },
];

const LOG_DATA = [
  "INIT_SEQUENCE_START...",
  "LOADING_NEURAL_WEIGHTS [OK]",
  "CALIBRATING_MOTORS... [12ms]",
  "VISION_SYSTEM_ONLINE [STEREO]",
  "CONNECTING_TO_FLEET_MESH...",
  "AUTHORIZED_HANDSHAKE_COMPLETE",
  "THERMAL_REGULATION: NOMINAL",
  "BATTERY_OPTIMIZATION: ACTIVE",
  "TASK_QUEUE: EMPTY",
  "AWAITING_COMMAND_INPUT..."
];

export const Productivity: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [logs, setLogs] = useState<string[]>(LOG_DATA);

  // Simulate live terminal logs
  useEffect(() => {
    const interval = setInterval(() => {
      setLogs(prev => {
        const newLogs = [...prev];
        newLogs.shift();
        const actions = ["OPTIMIZING_PATH", "SYNCING_DATA", "CHECKING_SENSORS", "PING_LOC_MESH", "MEMORY_GC"];
        const randomAction = actions[Math.floor(Math.random() * actions.length)];
        newLogs.push(`${randomAction}... [${Math.floor(Math.random() * 20)}ms]`);
        return newLogs;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col lg:flex-row bg-[#080808] border-b border-white/5">
      {/* Left Panel: Text */}
      <div className="w-full lg:w-1/3 p-12 lg:p-24 flex flex-col justify-center border-r border-white/5 relative overflow-hidden z-10">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        </div>
        
        <div className="relative z-10">
          <TechBadge type="warning">OPEX OPTIMIZATION</TechBadge>
          <Reveal>
            <h2 className="text-4xl lg:text-5xl font-light mt-8 mb-6 text-white">
              Consistency is <br/>
              <span className="text-cyan-400 font-normal">Currency.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-white/60 mb-8 leading-relaxed font-light text-lg">
              Human labor performance fluctuates due to fatigue, breaks, and physiological limits. 
              Physical Agents deliver <span className="text-white">flat-line stability</span> across all key operational metrics.
            </p>
          </Reveal>
          
          <Reveal delay={0.4}>
            <div className="space-y-6 mt-8 border-t border-white/10 pt-8">
              <div className="flex items-start gap-4">
                 <div className="bg-white/5 p-2 rounded-sm border border-white/10 text-cyan-400">
                    <Clock size={20} />
                 </div>
                 <div>
                    <div className="text-white font-mono text-sm uppercase tracking-wider">Uptime</div>
                    <div className="text-white/40 text-xs font-light mt-1">Zero shift-change downtime.</div>
                 </div>
              </div>
              <div className="flex items-start gap-4">
                 <div className="bg-white/5 p-2 rounded-sm border border-white/10 text-emerald-400">
                    <TrendingDown size={20} />
                 </div>
                 <div>
                    <div className="text-white font-mono text-sm uppercase tracking-wider">Variance</div>
                    <div className="text-white/40 text-xs font-light mt-1">Eliminate performance volatility.</div>
                 </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Right Panel: Command Center Interface */}
      <motion.div 
        className="w-full lg:w-2/3 bg-[#050505] relative p-6 md:p-12 flex flex-col"
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
      >
         <div className="flex-grow relative border border-white/10 bg-[#0a0a0a] overflow-hidden p-1 md:p-2 flex flex-col md:flex-row">
            <CornerBorder />
            
            {/* Radar Chart Area */}
            <div className="flex-grow relative h-[400px] md:h-auto p-4 flex flex-col">
               <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                   <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-cyan-500 animate-pulse shadow-[0_0_10px_cyan]"></div>
                      <span className="font-mono text-xs text-cyan-400 tracking-[0.2em] uppercase">Telemetry // Unit 04-A</span>
                   </div>
                   <div className="font-mono text-[10px] text-white/30">REFRESH: 60HZ</div>
               </div>

               <div className="flex-grow relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                      <PolarGrid stroke="#222" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                      <Radar
                        name="Physical Agent"
                        dataKey="A"
                        stroke="#06b6d4"
                        strokeWidth={2}
                        fill="#06b6d4"
                        fillOpacity={0.2}
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
                        itemStyle={{ color: '#06b6d4', fontFamily: 'JetBrains Mono', fontSize: '12px' }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                  
                  {/* Overlay Stats */}
                  <div className="absolute bottom-0 left-0">
                     <div className="text-white/30 font-mono text-[10px]">EFFICIENCY_INDEX</div>
                     <div className="text-3xl text-white font-light">98.4<span className="text-sm text-cyan-500">%</span></div>
                  </div>
               </div>
            </div>

            {/* Side Terminal / Logs */}
            <div className="w-full md:w-64 border-l border-white/10 bg-black/20 p-4 flex flex-col font-mono text-[10px]">
                <div className="flex items-center gap-2 text-white/40 mb-4 border-b border-white/5 pb-2">
                   <Terminal size={12} />
                   <span>SYS_LOG</span>
                </div>
                <div className="flex-grow overflow-hidden relative space-y-1">
                    {logs.map((log, i) => (
                       <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1 - (logs.length - 1 - i) * 0.1, x: 0 }}
                          className={`truncate ${i === logs.length - 1 ? 'text-cyan-400' : 'text-white/50'}`}
                       >
                          {`> ${log}`}
                       </motion.div>
                    ))}
                    {/* Scan line effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent pointer-events-none animate-scan"></div>
                </div>

                {/* Mini Resource Monitor */}
                <div className="mt-4 space-y-3 border-t border-white/5 pt-4">
                   <div>
                      <div className="flex justify-between text-white/30 mb-1"><span>CPU_CORE_0</span><span>42%</span></div>
                      <div className="w-full h-1 bg-white/10"><div className="h-full bg-emerald-500 w-[42%]"></div></div>
                   </div>
                   <div>
                      <div className="flex justify-between text-white/30 mb-1"><span>MEM_ALLOC</span><span>12GB</span></div>
                      <div className="w-full h-1 bg-white/10"><div className="h-full bg-cyan-500 w-[60%]"></div></div>
                   </div>
                   <div>
                      <div className="flex justify-between text-white/30 mb-1"><span>THRM_STBL</span><span>34°C</span></div>
                      <div className="w-full h-1 bg-white/10"><div className="h-full bg-amber-500 w-[20%]"></div></div>
                   </div>
                </div>
            </div>

         </div>
      </motion.div>
    </section>
  );
};