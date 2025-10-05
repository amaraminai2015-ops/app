import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Zap, 
  Shield, 
  Globe, 
  Headphones, 
  Server, 
  Clock, 
  Cpu, 
  Activity, 
  Database, 
  Wifi, 
  Brain, 
  Gauge, 
  Layers3, 
  Eye, 
  Rocket, 
  GitBranch,
  BarChart3,
  Sparkles
} from "lucide-react";

interface FeaturesProps {
  totalRAM: number;
}

export function Features({ totalRAM }: FeaturesProps) {
  const features = [
    {
      title: "Unlimited RAM Scaling",
      description: "No RAM limits on Cloud Hosting. Instantly scale your memory from gigabytes to terabytes based on demand with zero downtime.",
      icon: Layers3,
      category: "Scalability",
      metrics: "Unlimited",
      gradient: "from-[#a83fff]/20 to-[#a83fff]/30", 
      iconGradient: "from-[#a83fff] to-[#a83fff]",
      glow: "purple"
    },
    {
      title: "AI-Powered Optimization",
      description: "Intelligent performance optimization powered by machine learning algorithms that automatically tune your server configuration for peak performance.",
      icon: Brain,
      category: "Innovation",
      metrics: "40% faster",
      gradient: "from-orange-500/20 to-orange-600/20",
      iconGradient: "from-orange-500 to-orange-600",
      glow: "orange"
    },
    {
      title: "Zero-Trust Security Suite",
      description: "Enterprise-grade security with AI-powered threat detection, end-to-end encryption, and compliance automation.",
      icon: Shield,
      category: "Security",
      metrics: "99.99% secure",
      gradient: "from-green-500/20 to-emerald-500/20",
      iconGradient: "from-green-500 to-emerald-500", 
      glow: "green"
    }
  ];

  return (
    <section id="features" className="py-24 px-6 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-gradient-to-br from-green-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative">

        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="group p-8 border-0 shadow-sm bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-sm hover:shadow-xl transition-all duration-500 hover:scale-[1.02] relative overflow-hidden"
              >
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 scale-150`}></div>
                
                <div className="relative space-y-6">
                  {/* Header with Icon and Category */}
                  <div className="flex items-start justify-between">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20`}>
                      <Icon className={`w-7 h-7 bg-gradient-to-r ${feature.iconGradient} bg-clip-text text-transparent`} />
                    </div>
                    <Badge variant="secondary" className="text-xs bg-muted/50 backdrop-blur-sm">
                      {feature.category}
                    </Badge>
                  </div>

                  {/* Title and Metrics */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-medium group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <div className={`text-sm font-medium px-2 py-1 rounded-lg bg-gradient-to-r ${feature.gradient} text-foreground`}>
                        {feature.metrics}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>

                  {/* Performance Indicator */}
                  <div className="flex items-center gap-3 pt-2">
                    <div className="flex-1 h-2 bg-muted/50 rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r ${feature.iconGradient} rounded-full w-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 delay-200`}></div>
                    </div>
                    <Activity className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>

                  {/* Tech Stack Indicators */}
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-1 h-8 bg-gradient-to-t ${feature.iconGradient} rounded-full opacity-60 animate-pulse`}
                        style={{ animationDelay: `${i * 100}ms` }}
                      ></div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Innovation Metrics */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center space-y-2 group">
            <div className="text-3xl font-medium bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
              99.99%
            </div>
            <p className="text-sm text-muted-foreground">AI Accuracy</p>
          </div>
          <div className="text-center space-y-2 group">
            <div className="text-3xl font-medium bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
              &lt;1ms
            </div>
            <p className="text-sm text-muted-foreground">Edge Latency</p>
          </div>
          <div className="text-center space-y-2 group">
            <div className="text-3xl font-medium bg-gradient-to-r from-purple-500 to-violet-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
              {totalRAM}GB+
            </div>
            <p className="text-sm text-muted-foreground">Unlimited RAM</p>
          </div>
          <div className="text-center space-y-2 group">
            <div className="text-3xl font-medium bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
              24/7
            </div>
            <p className="text-sm text-muted-foreground">AI Monitoring</p>
          </div>
        </div>
      </div>
    </section>
  );
}