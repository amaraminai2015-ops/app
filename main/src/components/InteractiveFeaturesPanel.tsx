import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Slider } from "./ui/slider";
import { 
  Cpu, 
  Clock, 
  Zap, 
  ArrowUp, 
  ArrowDown, 
  CheckCircle,
  Settings,
  Activity,
  TrendingUp,
  Users,
  Globe,
  BarChart3,
  Server,
  Database,
  Network,
  Shield,
  Gauge,
  Megaphone,
  AlertTriangle,
  HardDrive,
  Wifi,
  Upload,
  Download,
  Folder,
  FileText,
  Monitor,
  Play,
  Pause
} from "lucide-react";


interface Plan {
  ram: number;
  storage: number;
  price: number;
  bandwidth: {
    monthly: number;
    daily: number;
    burst: number;
  };
  visitors: {
    concurrent: number;
    monthly: number;
    peak: number;
  };
}

interface ServerMetric {
  id: string;
  x: number;
  y: number;
  intensity: number;
  timestamp: number;
}

export function InteractiveFeaturesPanel() {
  const [currentPlan, setCurrentPlan] = useState<Plan>({ 
    ram: 8, 
    storage: 100, 
    price: 153.70,
    bandwidth: { monthly: 2000, daily: 65, burst: 150 },
    visitors: { concurrent: 2500, monthly: 600000, peak: 3200 }
  });
  const [isAnimating, setIsAnimating] = useState(false);
  const [isAutoMode, setIsAutoMode] = useState(true);
  const [lastUserInteraction, setLastUserInteraction] = useState(0);
  const [liveMetrics, setLiveMetrics] = useState({
    cpuUsage: 23.5,
    memoryUsage: 45.2,
    networkThroughput: 847,
    responseTime: 28,
    activeConnections: 1847,
    efficiency: 98.7,
    loadLevel: 'Optimal',
    uptime: 99.96
  });

  // Professional server monitoring states
  const [serverMetrics, setServerMetrics] = useState<ServerMetric[]>([]);
  
  // Marketing event states
  const [marketingEvent, setMarketingEvent] = useState<{
    type: 'boost' | 'crisis' | null;
    multiplier: number;
    endTime: number;
  }>({ type: null, multiplier: 1, endTime: 0 });
  
  const [eventEffects, setEventEffects] = useState<{
    id: string;
    type: 'positive' | 'negative';
    timestamp: number;
  }[]>([]);

  // Storage and bandwidth monitoring
  const [storageMetrics, setStorageMetrics] = useState({
    used: 0,
    cached: 0,
    uploadSpeed: 0,
    downloadSpeed: 0
  });

  // Animation state for smooth transitions
  const [animationState, setAnimationState] = useState({
    isAnimating: false,
    startValues: { ram: 8, storage: 100 },
    targetValues: { ram: 8, storage: 100 },
    startTime: 0,
    duration: 1500
  });

  // Auto-scaling state
  const [autoScalingActive, setAutoScalingActive] = useState(false);
  const [lastAutoScale, setLastAutoScale] = useState(0);

  // Calculate storage, bandwidth and price based on RAM and storage
  const calculatePlanMetrics = (ram: number, storage: number) => {
    const price = (ram * 8) + (storage * 0.12); // $0.12 per GB storage
    
    // Professional visitor calculations
    const baseVisitorsPerGB = 300;
    const efficiencyMultiplier = 1.2; // Vercaa optimization bonus
    const concurrent = Math.round(ram * baseVisitorsPerGB * efficiencyMultiplier);
    
    // Bandwidth calculations based on storage and RAM
    const baseMonthlyBandwidth = storage * 20; // 20GB bandwidth per GB storage
    const ramBandwidthBonus = ram * 50; // Additional bandwidth per GB RAM
    const monthlyBandwidth = baseMonthlyBandwidth + ramBandwidthBonus;
    const dailyBandwidth = Math.round(monthlyBandwidth / 30);
    const burstBandwidth = Math.round(dailyBandwidth * 2.3); // 2.3x burst capacity
    
    // Total visitors: based on bandwidth and storage capacity
    const totalVisitors = Math.round(concurrent * 24 * 30); // Monthly estimation
    
    // Peak capacity: 30% higher than concurrent average
    const peak = Math.round(concurrent * 1.3);
    
    return {
      price,
      bandwidth: { 
        monthly: monthlyBandwidth, 
        daily: dailyBandwidth, 
        burst: burstBandwidth 
      },
      visitors: { concurrent, monthly: totalVisitors, peak }
    };
  };

  // Easing function for smooth acceleration/deceleration
  const easeInOutCubic = (t: number): number => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  // Generate server activity indicators
  const generateServerMetric = () => {
    const metric: ServerMetric = {
      id: `metric-${Date.now()}-${Math.random()}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      intensity: 0.3 + Math.random() * 0.7,
      timestamp: Date.now()
    };
    
    setServerMetrics(prev => [...prev.slice(-12), metric]); // Keep last 12 metrics
  };

  // Get load level color based on current usage
  const getLoadColor = (usage: number) => {
    if (usage < 30) return { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-600' };
    if (usage < 60) return { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-600' };
    if (usage < 80) return { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-600' };
    return { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-600' };
  };

  // Get efficiency status
  const getEfficiencyStatus = (efficiency: number) => {
    if (efficiency >= 98) return { color: 'text-green-600', status: 'Excellent', indicator: 'bg-green-500' };
    if (efficiency >= 95) return { color: 'text-blue-600', status: 'Good', indicator: 'bg-blue-500' };
    if (efficiency >= 90) return { color: 'text-yellow-600', status: 'Fair', indicator: 'bg-yellow-500' };
    return { color: 'text-orange-600', status: 'Needs Optimization', indicator: 'bg-orange-500' };
  };

  // Update metrics when plan changes
  useEffect(() => {
    const { price, bandwidth, visitors } = calculatePlanMetrics(currentPlan.ram, currentPlan.storage);
    setCurrentPlan(prev => ({ ...prev, price, bandwidth, visitors }));
  }, [currentPlan.ram, currentPlan.storage]);

  // Auto-scaling logic
  const performAutoScaling = (cpuUsage: number, memoryUsage: number, activeConnections: number, eventMultiplier: number) => {
    if (!isAutoMode) return { ram: currentPlan.ram, storage: currentPlan.storage };

    const now = Date.now();
    const timeSinceLastAutoScale = now - lastAutoScale;
    
    // Only auto-scale every 4 seconds to avoid too frequent changes
    if (timeSinceLastAutoScale < 4000) {
      return { ram: currentPlan.ram, storage: currentPlan.storage };
    }

    let newRAM = currentPlan.ram;
    let newStorage = currentPlan.storage;
    let shouldScale = false;

    const averageLoad = (cpuUsage + memoryUsage) / 2;
    const connectionRatio = activeConnections / currentPlan.visitors.concurrent;
    const isHighEvent = eventMultiplier > 1.5 || eventMultiplier < 0.6;

    // Scale up conditions - be responsive to high load
    if (averageLoad > 75 || connectionRatio > 0.8 || isHighEvent) {
      if (currentPlan.ram < 32 && (cpuUsage > 70 || connectionRatio > 0.75)) {
        newRAM = Math.min(32, currentPlan.ram + 2);
        shouldScale = true;
      }
      if (connectionRatio > 0.85 && currentPlan.storage < 500) {
        newStorage = Math.min(500, currentPlan.storage + 25);
        shouldScale = true;
      }
    }
    // Scale down conditions - be conservative
    else if (averageLoad < 35 && connectionRatio < 0.3 && eventMultiplier <= 1) {
      if (currentPlan.ram > 4 && cpuUsage < 30) {
        newRAM = Math.max(4, currentPlan.ram - 2);
        shouldScale = true;
      }
      if (connectionRatio < 0.2 && currentPlan.storage > 50) {
        newStorage = Math.max(50, currentPlan.storage - 25);
        shouldScale = true;
      }
    }

    if (shouldScale) {
      setLastAutoScale(now);
      setAutoScalingActive(true);
      setTimeout(() => setAutoScalingActive(false), 3000);
      return { ram: newRAM, storage: newStorage };
    }

    return { ram: currentPlan.ram, storage: currentPlan.storage };
  };

  // Update live metrics and generate server activity
  useEffect(() => {
    const interval = setInterval(() => {
      // Always update metrics if there's an active event, regardless of auto mode
      const now = Date.now();
      const hasActiveEvent = marketingEvent.type !== null && marketingEvent.endTime > now;
      
      // Continue updating if auto mode is on OR there's an active event
      if (!isAutoMode && !hasActiveEvent) {
        return; // Pause updates only when no auto mode AND no active events
      }

      const baseLoad = (currentPlan.ram / 32) * 100;
      const baseConnectionLoad = (currentPlan.visitors.concurrent / 12800) * 100;
      
      // Apply marketing event multiplier
      const eventMultiplier = hasActiveEvent ? marketingEvent.multiplier : 1;
      const adjustedConnectionLoad = baseConnectionLoad * eventMultiplier;
      
      // Enhanced metrics calculation for more dramatic responses during events
      const cpuUsage = Math.max(15, Math.min(95, 20 + adjustedConnectionLoad * 0.8 + Math.random() * 15));
      const memoryUsage = Math.max(20, Math.min(95, baseLoad + adjustedConnectionLoad * 0.5 + Math.random() * 20));
      const responseTime = Math.max(15, Math.round(25 + adjustedConnectionLoad * 0.8 + Math.random() * 30));
      const efficiency = Math.max(85, Math.min(99.5, 98.5 - adjustedConnectionLoad * 0.08 + Math.random() * 3));
      const networkThroughput = Math.round(500 + adjustedConnectionLoad * 12 + Math.random() * 300);
      const activeConnections = Math.round(currentPlan.visitors.concurrent * eventMultiplier * (0.5 + Math.random() * 0.4));
      
      setLiveMetrics({
        cpuUsage,
        memoryUsage,
        networkThroughput,
        responseTime,
        activeConnections,
        efficiency,
        loadLevel: adjustedConnectionLoad < 30 ? 'Optimal' : adjustedConnectionLoad < 60 ? 'Normal' : adjustedConnectionLoad < 80 ? 'High' : adjustedConnectionLoad < 90 ? 'Peak' : 'Critical',
        uptime: Math.max(99.75, Math.min(99.99, 99.95 - (adjustedConnectionLoad > 80 ? 0.1 : 0) + (Math.random() - 0.5) * 0.08))
      });

      // Perform auto-scaling based on current metrics (only when auto mode is enabled)
      const scalingResult = performAutoScaling(cpuUsage, memoryUsage, activeConnections, eventMultiplier);
      if (scalingResult.ram !== currentPlan.ram || scalingResult.storage !== currentPlan.storage) {
        setCurrentPlan(prev => ({ 
          ...prev, 
          ram: scalingResult.ram, 
          storage: scalingResult.storage 
        }));
      }

      // Generate server activity based on load
      const activityChance = Math.min(adjustedConnectionLoad / 100, 0.9);
      if (Math.random() < activityChance) {
        generateServerMetric();
      }

      // Update storage metrics
      const storageUsagePercent = Math.min(85, 15 + adjustedConnectionLoad * 0.8 + Math.random() * 10);
      const cachedPercent = Math.min(40, 5 + adjustedConnectionLoad * 0.3 + Math.random() * 8);
      
      setStorageMetrics({
        used: storageUsagePercent,
        cached: cachedPercent,
        uploadSpeed: Math.round(10 + adjustedConnectionLoad * 0.5 + Math.random() * 15),
        downloadSpeed: Math.round(25 + adjustedConnectionLoad * 1.2 + Math.random() * 20)
      });


    }, 2000);

    return () => clearInterval(interval);
  }, [currentPlan.visitors.concurrent, currentPlan.ram, marketingEvent, isAutoMode, lastAutoScale]);

  // Clean up old server metrics and event effects
  useEffect(() => {
    const cleanup = setInterval(() => {
      const now = Date.now();
      setServerMetrics(prev => prev.filter(metric => now - metric.timestamp < 6000));
      setEventEffects(prev => prev.filter(effect => now - effect.timestamp < 4000));
      
      // Clean up expired marketing events
      if (marketingEvent.endTime > 0 && now > marketingEvent.endTime) {
        setMarketingEvent({ type: null, multiplier: 1, endTime: 0 });
      }
    }, 1000);

    return () => clearInterval(cleanup);
  }, [marketingEvent]);

  const handleRAMChange = (value: number[]) => {
    setAnimationState(prev => ({ ...prev, isAnimating: false }));
    setIsAnimating(true);
    setCurrentPlan(prev => ({ ...prev, ram: value[0] }));
    setLastUserInteraction(Date.now());
    setIsAutoMode(false);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleStorageChange = (value: number[]) => {
    setAnimationState(prev => ({ ...prev, isAnimating: false }));
    setIsAnimating(true);
    setCurrentPlan(prev => ({ ...prev, storage: value[0] }));
    setLastUserInteraction(Date.now());
    setIsAutoMode(false);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const triggerMarketingBoost = () => {
    const luckFactor = 1.2 + Math.random() * 0.8;
    const duration = 8000 + Math.random() * 7000;
    
    setMarketingEvent({
      type: 'boost',
      multiplier: luckFactor,
      endTime: Date.now() + duration
    });
    
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        setEventEffects(prev => [...prev, {
          id: `boost-${Date.now()}-${i}`,
          type: 'positive',
          timestamp: Date.now()
        }]);
      }, i * 200);
    }
    
    setLastUserInteraction(Date.now());
    setIsAutoMode(false);
  };

  const triggerPRCrisis = () => {
    const severityFactor = 0.3 + Math.random() * 0.4;
    const duration = 6000 + Math.random() * 9000;
    
    setMarketingEvent({
      type: 'crisis',
      multiplier: severityFactor,
      endTime: Date.now() + duration
    });
    
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        setEventEffects(prev => [...prev, {
          id: `crisis-${Date.now()}-${i}`,
          type: 'negative',
          timestamp: Date.now()
        }]);
      }, i * 300);
    }
    
    setLastUserInteraction(Date.now());
    setIsAutoMode(false);
  };

  const efficiencyStatus = getEfficiencyStatus(liveMetrics.efficiency);
  const cpuLoadColor = getLoadColor(liveMetrics.cpuUsage);
  const memoryLoadColor = getLoadColor(liveMetrics.memoryUsage);

  return (
    <div className="w-full relative">
      {/* Horizontal Full-Screen Professional Dashboard */}
      <div className="relative backdrop-blur-3xl bg-white/[0.15] rounded-3xl border border-white/[0.25] shadow-2xl overflow-hidden" style={{ backdropFilter: 'blur(40px) saturate(150%)' }}>
        


        {/* Marketing Event Effects */}
        <div className="absolute inset-0 pointer-events-none rounded-3xl overflow-hidden">
          {eventEffects.map((effect) => (
            <div
              key={effect.id}
              className={`absolute w-6 h-6 rounded-full animate-ping transition-all duration-2000 ${
                effect.type === 'positive' 
                  ? 'bg-green-500 shadow-lg shadow-green-500/50' 
                  : 'bg-red-500 shadow-lg shadow-red-500/50'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDuration: `${1 + Math.random()}s`
              }}
            />
          ))}
        </div>

        {/* Marketing Event Overlay */}
        {marketingEvent.type && marketingEvent.endTime > Date.now() && (
          <div className={`absolute inset-0 rounded-3xl transition-all duration-1000 ${
            marketingEvent.type === 'boost' 
              ? 'bg-gradient-to-br from-green-500/[0.08] to-emerald-500/[0.04]'
              : 'bg-gradient-to-br from-red-500/[0.08] to-orange-500/[0.04]'
          }`}>
            <div className={`absolute inset-0 rounded-3xl animate-pulse ${
              marketingEvent.type === 'boost' 
                ? 'bg-green-500/[0.02]'
                : 'bg-red-500/[0.02]'
            }`} />
          </div>
        )}

        {/* Enhanced Glass shimmer effect */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.2] to-transparent w-full h-full animate-glass-shimmer"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.1] via-transparent to-white/[0.05] animate-glass-reflection"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 p-8">
          

          
          {/* Dashboard Header - Full Width */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#a83fff]"></div>
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="text-xl font-medium text-slate-900">Playground Demo</div>

            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsAutoMode(!isAutoMode)}
                className="text-slate-700 hover:text-slate-900 hover:bg-white/10"
              >
                {isAutoMode ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isAutoMode ? 'Pause Auto' : 'Resume Auto'}
              </Button>
            </div>
          </div>

          {/* Main Horizontal Dashboard Grid */}
          <div className="grid grid-cols-12 gap-8">
            
            {/* Left Section - Performance Metrics */}
            <div className="col-span-12 lg:col-span-4">
              <div className="space-y-6">
                
                {/* Primary Performance Card */}
                <div className="relative overflow-hidden rounded-2xl p-6 group/card hover:scale-[1.01] transition-all duration-300">
                  <div className="absolute inset-0 backdrop-blur-xl bg-gradient-to-br from-[#a83fff]/[0.06] to-transparent rounded-2xl transition-all duration-300"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.15] group-hover/card:from-white/[0.2] to-transparent rounded-2xl transition-all duration-300"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-center gap-3 mb-6">
                      <Activity className="w-5 h-5 text-[#a83fff]" />
                      <h3 className="text-lg font-medium text-slate-900">Live Performance</h3>
                      <div className={`w-3 h-3 rounded-full ${efficiencyStatus.indicator} animate-pulse`}></div>
                    </div>
                    
                    {/* Hero Metric */}
                    <div className="text-center mb-6">
                      <div className="text-4xl font-medium text-[#a83fff] mb-2">
                        {(liveMetrics.activeConnections / 1000).toFixed(1)}K
                      </div>
                      <div className="text-sm text-slate-700">Active Connections</div>
                      <div className="text-xs text-slate-500">Real-time concurrent users</div>
                    </div>
                    
                    {/* Performance Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center">
                        <div className={`text-2xl font-medium mb-1 ${cpuLoadColor.text}`}>
                          {liveMetrics.cpuUsage.toFixed(1)}%
                        </div>
                        <div className="text-xs text-slate-700">CPU Load</div>
                      </div>
                      
                      <div className="text-center">
                        <div className={`text-2xl font-medium mb-1 ${memoryLoadColor.text}`}>
                          {liveMetrics.memoryUsage.toFixed(1)}%
                        </div>
                        <div className="text-xs text-slate-700">Memory</div>
                      </div>
                      
                      <div className="text-center">
                        <div className={`text-2xl font-medium mb-1 ${
                          liveMetrics.responseTime > 100 ? 'text-red-400' :
                          liveMetrics.responseTime > 60 ? 'text-orange-400' :
                          liveMetrics.responseTime > 40 ? 'text-yellow-400' :
                          'text-green-400'
                        }`}>
                          {liveMetrics.responseTime}ms
                        </div>
                        <div className="text-xs text-slate-700">Response</div>
                      </div>
                      
                      <div className="text-center">
                        <div className={`text-2xl font-medium mb-1 ${efficiencyStatus.color}`}>
                          {liveMetrics.efficiency.toFixed(1)}%
                        </div>
                        <div className="text-xs text-slate-700">Efficiency</div>
                      </div>
                    </div>

                    {/* Load Visualization */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-700">Server Load</span>
                        <span className={`${
                          liveMetrics.loadLevel === 'Critical' ? 'text-red-500' :
                          liveMetrics.loadLevel === 'Peak' ? 'text-orange-500' :
                          liveMetrics.loadLevel === 'High' ? 'text-yellow-500' :
                          liveMetrics.loadLevel === 'Normal' ? 'text-blue-500' :
                          'text-green-500'
                        }`}>{liveMetrics.loadLevel}</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            liveMetrics.loadLevel === 'Critical' ? 'bg-gradient-to-r from-red-500 to-red-400' :
                            liveMetrics.loadLevel === 'Peak' ? 'bg-gradient-to-r from-orange-500 to-orange-400' :
                            liveMetrics.loadLevel === 'High' ? 'bg-gradient-to-r from-yellow-500 to-yellow-400' :
                            liveMetrics.loadLevel === 'Normal' ? 'bg-gradient-to-r from-blue-500 to-blue-400' :
                            'bg-gradient-to-r from-green-500 to-green-400'
                          }`}
                          style={{ width: `${Math.min(100, (liveMetrics.activeConnections / currentPlan.visitors.concurrent) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Network Metrics */}
                <div className="relative overflow-hidden rounded-2xl p-4 group/card hover:scale-[1.01] transition-all duration-300">
                  <div className="absolute inset-0 backdrop-blur-xl bg-white/[0.12] group-hover/card:bg-white/[0.18] rounded-2xl transition-all duration-300"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.2] group-hover/card:from-white/[0.25] to-transparent rounded-2xl transition-all duration-300"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <Network className="w-4 h-4 text-blue-500" />
                      <h4 className="text-sm font-medium text-slate-900">Network Analytics</h4>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-xl font-medium text-blue-400 mb-1">
                          {(liveMetrics.networkThroughput / 1000).toFixed(1)}
                        </div>
                        <div className="text-xs text-slate-700">Gbps Throughput</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-medium text-green-400 mb-1">
                          {currentPlan.bandwidth.monthly}
                        </div>
                        <div className="text-xs text-slate-700">GB/month</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Center Section - Configuration */}
            <div className="col-span-12 lg:col-span-4">
              <div className="relative overflow-hidden rounded-2xl p-6 group/card hover:scale-[1.01] transition-all duration-300 h-full">
                <div className="absolute inset-0 backdrop-blur-xl bg-white/[0.12] group-hover/card:bg-white/[0.18] rounded-2xl transition-all duration-300"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.2] group-hover/card:from-white/[0.25] to-transparent rounded-2xl transition-all duration-300"></div>
                
                <div className="relative z-10 space-y-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Activity className="w-5 h-5 text-green-500 animate-pulse" />
                      <h3 className="text-lg font-medium text-slate-900">Load Stack</h3>
                    </div>
                    <div className={`text-4xl font-medium mb-2 cursor-pointer hover:scale-110 transition-transform duration-300 ${
                      liveMetrics.uptime < 99.5 ? 'text-red-500' :
                      liveMetrics.uptime < 99.8 ? 'text-orange-500' :
                      liveMetrics.uptime < 99.9 ? 'text-yellow-500' :
                      'text-green-500'
                    }`}>
                      {liveMetrics.uptime.toFixed(2)}%
                    </div>
                    <div className="text-sm text-slate-700">Live Uptime Score</div>
                    <div className="mt-3 flex justify-center gap-4 text-xs">
                      <span className={`cursor-pointer transition-colors ${
                        liveMetrics.responseTime > 100 ? 'text-red-500 hover:text-red-600' :
                        liveMetrics.responseTime > 60 ? 'text-orange-500 hover:text-orange-600' :
                        liveMetrics.responseTime > 40 ? 'text-yellow-500 hover:text-yellow-600' :
                        'text-blue-500 hover:text-blue-600'
                      }`}>
                        {liveMetrics.responseTime}ms response
                      </span>
                      <span className="text-purple-500 hover:text-purple-600 cursor-pointer transition-colors">
                        {Math.floor(liveMetrics.networkThroughput / 10)} req/sec
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-slate-500">
                      {isAutoMode ? 'Auto-scaling enabled' : 'Manual control active'}
                    </div>
                  </div>

                  {/* RAM Configuration */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-[#a83fff]" />
                        <span className="text-sm text-slate-900">RAM Memory</span>
                        {autoScalingActive && isAutoMode && (
                          <ArrowUp className="w-3 h-3 text-green-500 animate-bounce" />
                        )}
                      </div>
                      <Badge variant="outline" className={`text-xs ${cpuLoadColor.bg} ${cpuLoadColor.border} text-slate-800 border-slate-300`}>
                        {currentPlan.ram}GB
                      </Badge>
                    </div>
                    <Slider
                      value={[currentPlan.ram]}
                      onValueChange={handleRAMChange}
                      max={32}
                      min={2}
                      step={2}
                      className="mb-2"
                      disabled={isAutoMode}
                    />
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>2GB • Basic</span>
                      <span>32GB • Enterprise</span>
                    </div>
                  </div>

                  {/* Storage Configuration */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <HardDrive className="w-4 h-4 text-orange-500" />
                        <span className="text-sm text-slate-900">Storage Space</span>
                        {autoScalingActive && isAutoMode && (
                          <ArrowUp className="w-3 h-3 text-green-500 animate-bounce" />
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs bg-orange-500/10 border-orange-500/30 text-orange-600">
                        {currentPlan.storage}GB
                      </Badge>
                    </div>
                    <Slider
                      value={[currentPlan.storage]}
                      onValueChange={handleStorageChange}
                      max={500}
                      min={25}
                      step={25}
                      className="mb-2"
                      disabled={isAutoMode}
                    />
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>25GB • Starter</span>
                      <span>500GB • Enterprise</span>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-center">
                        <div className="text-slate-900 font-medium">{(currentPlan.visitors.concurrent / 1000).toFixed(1)}K</div>
                        <div className="text-slate-500 text-xs">Visitor Capacity</div>
                      </div>
                      <div className="text-center">
                        <div className="text-slate-900 font-medium">{currentPlan.bandwidth.monthly}GB</div>
                        <div className="text-slate-500 text-xs">Bandwidth/Mo</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Testing & Analytics */}
            <div className="col-span-12 lg:col-span-4">
              <div className="space-y-6">
                
                {/* Storage Analytics */}
                <div className="relative overflow-hidden rounded-2xl p-6 group/card hover:scale-[1.01] transition-all duration-300">
                  <div className="absolute inset-0 backdrop-blur-xl bg-white/[0.12] group-hover/card:bg-white/[0.18] rounded-2xl transition-all duration-300"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.2] group-hover/card:from-white/[0.25] to-transparent rounded-2xl transition-all duration-300"></div>
                  

                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Database className="w-4 h-4 text-green-500" />
                      <h4 className="text-lg font-medium text-slate-900">Storage Analytics</h4>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-700">Storage Used</span>
                          <span className={`${
                            storageMetrics.used > 85 ? 'text-red-400' :
                            storageMetrics.used > 70 ? 'text-orange-400' :
                            storageMetrics.used > 50 ? 'text-yellow-400' :
                            'text-green-400'
                          }`}>{storageMetrics.used.toFixed(1)}%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${
                              storageMetrics.used > 85 ? 'bg-gradient-to-r from-red-500 to-red-400' :
                              storageMetrics.used > 70 ? 'bg-gradient-to-r from-orange-500 to-orange-400' :
                              storageMetrics.used > 50 ? 'bg-gradient-to-r from-yellow-500 to-yellow-400' :
                              'bg-gradient-to-r from-green-500 to-emerald-400'
                            }`}
                            style={{ width: `${storageMetrics.used}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-center">
                          <div className="text-blue-400 font-medium">{storageMetrics.uploadSpeed} MB/s</div>
                          <div className="text-slate-500 text-xs flex items-center justify-center gap-1">
                            <Upload className="w-3 h-3" />
                            Upload
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-green-400 font-medium">{storageMetrics.downloadSpeed} MB/s</div>
                          <div className="text-slate-500 text-xs flex items-center justify-center gap-1">
                            <Download className="w-3 h-3" />
                            Download
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Load Testing Controls */}
                <div className="relative overflow-hidden rounded-2xl p-6 group/card hover:scale-[1.01] transition-all duration-300">
                  <div className="absolute inset-0 backdrop-blur-xl bg-white/[0.12] group-hover/card:bg-white/[0.18] rounded-2xl transition-all duration-300"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.2] group-hover/card:from-white/[0.25] to-transparent rounded-2xl transition-all duration-300"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <BarChart3 className="w-4 h-4 text-[#a83fff]" />
                      <h4 className="text-sm font-medium text-slate-900">Load Testing</h4>
                    </div>
                    
                    <div className="space-y-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={triggerMarketingBoost}
                        disabled={marketingEvent.type !== null}
                        className={`w-full h-10 transition-all duration-300 ${
                          marketingEvent.type === 'boost' 
                            ? 'bg-green-500/20 text-green-300 border-green-500/30 animate-pulse' 
                            : 'hover:bg-green-500/10 hover:text-green-400 hover:border-green-500/30 text-slate-800 border-slate-300'
                        }`}
                      >
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Simulate Traffic Surge
                      </Button>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={triggerPRCrisis}
                        disabled={marketingEvent.type !== null}
                        className={`w-full h-10 transition-all duration-300 ${
                          marketingEvent.type === 'crisis' 
                            ? 'bg-red-500/20 text-red-300 border-red-500/30 animate-pulse' 
                            : 'hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 text-slate-800 border-slate-300'
                        }`}
                      >
                        <AlertTriangle className="w-4 h-4 mr-2" />
                        Simulate Load Crisis
                      </Button>

                      {marketingEvent.type && marketingEvent.endTime > Date.now() && (
                        <div className={`text-xs text-center py-2 rounded-lg transition-all duration-300 ${
                          marketingEvent.type === 'boost' 
                            ? 'text-green-400 bg-green-500/10' 
                            : 'text-red-400 bg-red-500/10'
                        }`}>
                          {marketingEvent.type === 'boost' 
                            ? `Traffic surge: +${((marketingEvent.multiplier - 1) * 100).toFixed(0)}% load`
                            : `Load impact: -${((1 - marketingEvent.multiplier) * 100).toFixed(0)}% capacity`
                          }
                        </div>
                      )}
                    </div>

                    {/* System Status */}
                    <div className="pt-4 border-t border-slate-200 mt-4">
                      <div className="space-y-2">
                        {[
                          { 
                            label: 'Auto-scaling', 
                            status: isAutoMode ? (autoScalingActive ? 'Scaling' : 'Active') : 'Paused', 
                            icon: CheckCircle, 
                            color: isAutoMode ? (autoScalingActive ? 'text-blue-400' : 'text-green-400') : 'text-gray-400' 
                          },
                          { label: 'Load Balancing', status: 'Optimal', icon: Shield, color: 'text-blue-400' },
                          { label: 'CDN Network', status: 'Global', icon: Globe, color: 'text-orange-400' }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <item.icon className={`w-3 h-3 ${item.color}`} />
                              <span className="text-xs text-slate-700">{item.label}</span>
                            </div>
                            <span className={`text-xs ${item.color}`}>{item.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}