import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { Switch } from "./ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Check, Zap, Shield, Globe, Server, ArrowRight, Calendar, Users, Megaphone, Gift, Heart, Briefcase, ChevronLeft, ChevronRight, HelpCircle } from "lucide-react";

type HostingType = "perday" | "shared" | "cloud" | "wordpress";

const hostingTypes = [
  { id: "perday", label: "Per-Day", icon: Zap },
  { id: "shared", label: "Shared", icon: Globe },
  { id: "cloud", label: "Cloud", icon: Server },
  { id: "wordpress", label: "WordPress", icon: Shield },
] as const;

const eventTemplates = [
  { id: "event", name: "Event", icon: Calendar, description: "Perfect for conferences, workshops, and gatherings" },
  { id: "conference", name: "Conference", icon: Users, description: "Professional conferences and business events" },
  { id: "campaign", name: "Campaign", icon: Megaphone, description: "Marketing campaigns and product launches" },
  { id: "birthday", name: "Birthday", icon: Gift, description: "Birthday parties and personal celebrations" },
  { id: "wedding", name: "Wedding", icon: Heart, description: "Wedding ceremonies and romantic events" },
  { id: "portfolio", name: "Portfolio", icon: Briefcase, description: "Professional portfolios and showcases" },
];

const sharedPlans = [
  { name: "Starter", basePrice: 9, websites: 1, storage: "10 GB", bandwidth: "100 GB" },
  { name: "Basic", basePrice: 19, websites: 5, storage: "50 GB", bandwidth: "500 GB" },
  { name: "Professional", basePrice: 39, websites: 25, storage: "100 GB", bandwidth: "Unlimited" },
  { name: "Business", basePrice: 79, websites: "Unlimited", storage: "200 GB", bandwidth: "Unlimited" },
];

const cloudPlans = [
  { name: "Starter", basePrice: 29, cpu: "2 vCPU", ram: "2 GB", storage: "80 GB SSD" },
  { name: "Pro", basePrice: 59, cpu: "4 vCPU", ram: "4 GB", storage: "160 GB SSD" },
  { name: "Business", basePrice: 119, cpu: "6 vCPU", ram: "8 GB", storage: "320 GB SSD" },
  { name: "Enterprise", basePrice: 239, cpu: "8 vCPU", ram: "12 GB", storage: "640 GB SSD", scalable: true },
];

const wordpressPlans = [
  { name: "Starter", basePrice: 15, sites: 1, visits: "25K", managed: { additional: 10, features: ["Auto Updates", "Security Scan"] } },
  { name: "Growth", basePrice: 35, sites: 3, visits: "100K", managed: { additional: 15, features: ["Auto Updates", "Security Scan", "Performance Optimization"] } },
  { name: "Scale", basePrice: 75, sites: 10, visits: "400K", managed: { additional: 25, features: ["Auto Updates", "Security Scan", "Performance Optimization", "Expert Support"] } },
];

export function Pricing() {
  const [activeCard, setActiveCard] = useState<HostingType>("perday");
  const [perdayDays, setPerdayDays] = useState([7]);
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const [sharedPlan, setSharedPlan] = useState([0]);
  const [cloudPlan, setCloudPlan] = useState([0]);
  const [cloudRam, setCloudRam] = useState([0]);
  const [wordpressPlan, setWordpressPlan] = useState([0]);
  const [isManaged, setIsManaged] = useState(false);

  // AI Recommendation System State
  const [showAIRecommendation, setShowAIRecommendation] = useState(false);
  const [websiteType, setWebsiteType] = useState("");
  const [monthlyVisitors, setMonthlyVisitors] = useState("");
  const [isRecommending, setIsRecommending] = useState(false);
  const [recommendationMade, setRecommendationMade] = useState(false);

  // Website type options
  const websiteTypes = [
    { id: "personal", label: "Personal Blog", icon: Heart, description: "Personal stories and content" },
    { id: "business", label: "Business Website", icon: Briefcase, description: "Company or service website" },
    { id: "ecommerce", label: "eCommerce Store", icon: Server, description: "Online shop and sales" },
    { id: "portfolio", label: "Portfolio", icon: Users, description: "Showcase work and projects" },
    { id: "nonprofit", label: "Non-Profit", icon: Globe, description: "Organization or charity site" },
    { id: "event", label: "Event/Campaign", icon: Calendar, description: "Temporary events or campaigns" },
  ];

  // Monthly visitor ranges
  const visitorRanges = [
    { id: "low", label: "Under 1K", range: "0-1,000", description: "Just getting started" },
    { id: "medium", label: "1K - 10K", range: "1,000-10,000", description: "Growing audience" },
    { id: "high", label: "10K - 50K", range: "10,000-50,000", description: "Established presence" },
    { id: "enterprise", label: "50K+", range: "50,000+", description: "High traffic site" },
  ];

  // AI Recommendation Logic
  const getRecommendation = () => {
    if (!websiteType || !monthlyVisitors) return null;

    // Per-Day hosting for events/campaigns
    if (websiteType === "event") {
      return {
        plan: "perday" as HostingType,
        reason: "Perfect for temporary events and campaigns with flexible duration",
        confidence: 95
      };
    }

    // Based on traffic and website type
    if (monthlyVisitors === "low") {
      if (websiteType === "personal" || websiteType === "portfolio") {
        return {
          plan: "shared" as HostingType,
          planLevel: 0, // Starter
          reason: "Shared hosting is perfect for personal sites with low traffic",
          confidence: 90
        };
      } else {
        return {
          plan: "shared" as HostingType,
          planLevel: 1, // Basic
          reason: "Basic shared hosting provides good resources for growing business sites",
          confidence: 85
        };
      }
    }

    if (monthlyVisitors === "medium") {
      if (websiteType === "ecommerce") {
        return {
          plan: "cloud" as HostingType,
          planLevel: 1, // Pro
          reason: "Cloud hosting ensures reliable performance for online stores",
          confidence: 92
        };
      } else {
        return {
          plan: "shared" as HostingType,
          planLevel: 2, // Professional
          reason: "Professional shared hosting handles medium traffic efficiently",
          confidence: 88
        };
      }
    }

    if (monthlyVisitors === "high") {
      if (websiteType === "ecommerce") {
        return {
          plan: "cloud" as HostingType,
          planLevel: 2, // Business
          reason: "Business cloud hosting provides the power needed for high-traffic stores",
          confidence: 95
        };
      } else {
        return {
          plan: "cloud" as HostingType,
          planLevel: 1, // Pro
          reason: "Cloud hosting ensures consistent performance for high-traffic sites",
          confidence: 90
        };
      }
    }

    if (monthlyVisitors === "enterprise") {
      return {
        plan: "cloud" as HostingType,
        planLevel: 3, // Enterprise
        reason: "Enterprise cloud hosting is essential for high-traffic, mission-critical sites",
        confidence: 98
      };
    }

    return null;
  };

  const applyRecommendation = async () => {
    setIsRecommending(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const recommendation = getRecommendation();
    if (recommendation) {
      setActiveCard(recommendation.plan);
      
      // Apply specific plan levels
      if (recommendation.plan === "shared" && recommendation.planLevel !== undefined) {
        setSharedPlan([recommendation.planLevel]);
      } else if (recommendation.plan === "cloud" && recommendation.planLevel !== undefined) {
        setCloudPlan([recommendation.planLevel]);
      } else if (recommendation.plan === "wordpress" && recommendation.planLevel !== undefined) {
        setWordpressPlan([recommendation.planLevel]);
      }
      
      setRecommendationMade(true);
    }
    
    setIsRecommending(false);
  };

  const handleCardClick = (cardType: HostingType) => {
    setActiveCard(cardType);
  };

  const handlePerdayChange = (action: () => void) => {
    setActiveCard("perday");
    action();
  };

  const handleSharedChange = (action: () => void) => {
    setActiveCard("shared");
    action();
  };

  const handleCloudChange = (action: () => void) => {
    setActiveCard("cloud");
    action();
  };

  const handleWordPressChange = (action: () => void) => {
    setActiveCard("wordpress");
    action();
  };

  const calculatePerdayPrice = () => {
    const n = Math.max(1, Math.min(perdayDays[0], 30)); // Clamp between 1-30 days
    const f = 29.9 / 30; // Floor per-day price ≈ $0.9967
    const r = 0.75; // Decay factor (balanced)
    
    // Exponential decay formula: daily_rate(n) = f + (2.99 - f) * r^(n - 1)
    const dailyRate = f + (2.99 - f) * Math.pow(r, n - 1);
    
    // Total cost = n * daily_rate(n)
    const totalCost = n * dailyRate;
    
    // Round to 2 decimal places for display
    return Math.round(totalCost * 100) / 100;
  };

  const calculateCloudPrice = () => {
    const plan = cloudPlans[cloudPlan[0]];
    const additionalRamCost = cloudPlan[0] === 3 ? cloudRam[0] * 8 : 0;
    return plan.basePrice + additionalRamCost;
  };

  const calculateWordPressPrice = () => {
    const plan = wordpressPlans[wordpressPlan[0]];
    const managedCost = isManaged ? plan.managed.additional : 0;
    return plan.basePrice + managedCost;
  };

  const getCurrentPrice = () => {
    switch (activeCard) {
      case "perday":
        return calculatePerdayPrice();
      case "shared":
        return sharedPlans[sharedPlan[0]].basePrice;
      case "cloud":
        return calculateCloudPrice();
      case "wordpress":
        return calculateWordPressPrice();
      default:
        return 0;
    }
  };

  const getCurrentPlan = () => {
    switch (activeCard) {
      case "perday":
        return `${perdayDays[0]} day${perdayDays[0] > 1 ? 's' : ''} hosting`;
      case "shared":
        return sharedPlans[sharedPlan[0]].name;
      case "cloud":
        return cloudPlans[cloudPlan[0]].name;
      case "wordpress":
        return wordpressPlans[wordpressPlan[0]].name;
      default:
        return "";
    }
  };

  const getCurrentSpecs = () => {
    switch (activeCard) {
      case "perday":
        return [
          `${perdayDays[0]} days hosting`,
          "Free subdomain included",
          `${eventTemplates[selectedTemplate].name} template`,
          "SSL certificate"
        ];
      case "shared":
        const shared = sharedPlans[sharedPlan[0]];
        return [
          `${shared.websites} website${shared.websites === 1 ? '' : 's'}`,
          `${shared.storage} storage`,
          `${shared.bandwidth} bandwidth`,
          "24/7 support"
        ];
      case "cloud":
        const cloud = cloudPlans[cloudPlan[0]];
        const totalRam = cloudPlan[0] === 3 ? 
          `${parseInt(cloud.ram.split(' ')[0]) + cloudRam[0]} GB RAM` : 
          cloud.ram;
        return [
          cloud.cpu,
          totalRam,
          cloud.storage,
          "Auto-scaling"
        ];
      case "wordpress":
        const wp = wordpressPlans[wordpressPlan[0]];
        const specs = [
          `${wp.sites} WordPress site${wp.sites === 1 ? '' : 's'}`,
          `${wp.visits} visits/month`,
          isManaged ? "Fully managed" : "Self-managed",
          "WordPress optimized"
        ];
        return specs;
      default:
        return [];
    }
  };

  const getActiveButtonText = () => {
    switch (activeCard) {
      case "perday":
        return "Start Hosting";
      case "shared":
      case "cloud":
      case "wordpress":
        return "Get Started";
      default:
        return "Get Started";
    }
  };

  const nextTemplate = () => {
    handlePerdayChange(() => setSelectedTemplate((prev) => (prev + 1) % eventTemplates.length));
  };

  const prevTemplate = () => {
    handlePerdayChange(() => setSelectedTemplate((prev) => (prev - 1 + eventTemplates.length) % eventTemplates.length));
  };

  return (
    <TooltipProvider>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl text-gray-900 mb-6">
            Design Your Perfect Hosting
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience our intelligent hosting configurator. Watch your plan come to life as you explore different options.
          </p>
        </div>

        {/* Compact Horizontal Pricing Interface */}
        <motion.div 
          className="bg-gradient-to-br from-white via-gray-50/50 to-white border border-gray-200/50 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 25px 25px, rgba(99, 102, 241, 0.3) 2px, transparent 0)',
              backgroundSize: '50px 50px'
            }}></div>
          </div>

          {/* Dashboard Header */}
          <div className="relative z-10 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <h3 className="text-xl font-semibold text-gray-900">Hosting Configurator</h3>
                <div className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-full border border-purple-200">
                  Live Preview
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <span>Real-time pricing</span>
              </div>
            </div>
          </div>

          {/* Main Horizontal Layout */}
          <div className="relative z-10 grid lg:grid-cols-12 gap-6">
            
            {/* Left: Hosting Type Cards (4 columns) */}
            <div className="lg:col-span-4">
              <div className="grid grid-cols-2 gap-3">
                
                {/* Per-Day Hosting Card */}
                <motion.div 
                  className={`bg-white border rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                    activeCard === "perday" 
                      ? "border-purple-200 bg-purple-50/30 shadow-lg" 
                      : "border-gray-200 hover:border-purple-200 hover:shadow-md"
                  }`}
                  onClick={() => handleCardClick("perday")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`p-1.5 rounded-lg ${activeCard === "perday" ? "bg-purple-100" : "bg-gray-100"}`}>
                      <Zap className={`w-4 h-4 ${activeCard === "perday" ? "text-purple-600" : "text-gray-600"}`} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">Per-Day</h4>
                      <p className="text-xs text-gray-500">Event hosting</p>
                    </div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">${calculatePerdayPrice()}</div>
                    <div className="text-xs text-gray-600">total</div>
                  </div>
                </motion.div>

                {/* Shared Hosting Card */}
                <motion.div 
                  className={`bg-white border rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                    activeCard === "shared" 
                      ? "border-green-200 bg-green-50/30 shadow-lg" 
                      : "border-gray-200 hover:border-green-200 hover:shadow-md"
                  }`}
                  onClick={() => handleCardClick("shared")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`p-1.5 rounded-lg ${activeCard === "shared" ? "bg-green-100" : "bg-gray-100"}`}>
                      <Globe className={`w-4 h-4 ${activeCard === "shared" ? "text-green-600" : "text-gray-600"}`} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">Shared</h4>
                      <p className="text-xs text-gray-500">Most popular</p>
                    </div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">${sharedPlans[sharedPlan[0]].basePrice}</div>
                    <div className="text-xs text-gray-600">per month</div>
                  </div>
                </motion.div>

                {/* Cloud Hosting Card */}
                <motion.div 
                  className={`bg-white border rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                    activeCard === "cloud" 
                      ? "border-orange-200 bg-orange-50/30 shadow-lg" 
                      : "border-gray-200 hover:border-orange-200 hover:shadow-md"
                  }`}
                  onClick={() => handleCardClick("cloud")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`p-1.5 rounded-lg ${activeCard === "cloud" ? "bg-orange-100" : "bg-gray-100"}`}>
                      <Server className={`w-4 h-4 ${activeCard === "cloud" ? "text-orange-600" : "text-gray-600"}`} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">Cloud</h4>
                      <p className="text-xs text-gray-500">High performance</p>
                    </div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">${calculateCloudPrice()}</div>
                    <div className="text-xs text-gray-600">per month</div>
                  </div>
                </motion.div>

                {/* WordPress Hosting Card */}
                <motion.div 
                  className={`bg-white border rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                    activeCard === "wordpress" 
                      ? "border-blue-200 bg-blue-50/30 shadow-lg" 
                      : "border-gray-200 hover:border-blue-200 hover:shadow-md"
                  }`}
                  onClick={() => handleCardClick("wordpress")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`p-1.5 rounded-lg ${activeCard === "wordpress" ? "bg-blue-100" : "bg-gray-100"}`}>
                      <Shield className={`w-4 h-4 ${activeCard === "wordpress" ? "text-blue-600" : "text-gray-600"}`} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">WordPress</h4>
                      <p className="text-xs text-gray-500">Optimized</p>
                    </div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">${calculateWordPressPrice()}</div>
                    <div className="text-xs text-gray-600">per month</div>
                  </div>
                </motion.div>
              </div>

              {/* AI Recommendation Box */}
              <motion.div 
                className="mt-4 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 border border-indigo-200 rounded-2xl p-4 shadow-lg relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {/* AI Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600"></div>
                  <div className="absolute top-0 left-0 w-full h-full" style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.1) 10px, rgba(255,255,255,.1) 20px)',
                  }}></div>
                </div>

                <div className="relative z-10">
                  {/* AI Header */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-pulse"></div>
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                    </div>
                    <h4 className="text-sm font-semibold text-indigo-900">AI Plan Finder</h4>
                    <div className="px-2 py-0.5 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 text-xs rounded-full border border-indigo-200">
                      Smart
                    </div>
                  </div>

                  <p className="text-xs text-indigo-700 mb-3">
                    Get AI recommendations for your perfect hosting plan
                  </p>

                  {!showAIRecommendation ? (
                    <motion.button
                      onClick={() => setShowAIRecommendation(true)}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="w-3 h-3 bg-white/20 rounded-full flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      </div>
                      Get AI Recommendation
                    </motion.button>
                  ) : (
                    <AnimatePresence mode="wait">
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3"
                      >
                        {/* Compact Website Type Selection */}
                        <div>
                          <label className="block text-xs font-medium text-indigo-900 mb-1.5">Website type?</label>
                          <div className="grid grid-cols-2 gap-1.5">
                            {websiteTypes.slice(0, 4).map((type) => (
                              <motion.button
                                key={type.id}
                                className={`flex items-center gap-1.5 p-1.5 rounded-lg text-left transition-all text-xs ${
                                  websiteType === type.id
                                    ? "bg-indigo-100 border border-indigo-300 text-indigo-900"
                                    : "bg-white border border-gray-200 text-gray-700 hover:border-indigo-200"
                                }`}
                                onClick={() => setWebsiteType(type.id)}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <type.icon className="w-2.5 h-2.5 flex-shrink-0" />
                                <span className="font-medium truncate">{type.label}</span>
                              </motion.button>
                            ))}
                          </div>
                        </div>

                        {/* Compact Monthly Visitors Selection */}
                        <div>
                          <label className="block text-xs font-medium text-indigo-900 mb-1.5">Monthly visitors?</label>
                          <div className="grid grid-cols-2 gap-1.5">
                            {visitorRanges.slice(0, 4).map((range) => (
                              <motion.button
                                key={range.id}
                                className={`p-2 rounded-lg text-center transition-all text-xs ${
                                  monthlyVisitors === range.id
                                    ? "bg-purple-100 border border-purple-300 text-purple-900"
                                    : "bg-white border border-gray-200 text-gray-700 hover:border-purple-200"
                                }`}
                                onClick={() => setMonthlyVisitors(range.id)}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <div className="font-medium">{range.label}</div>
                              </motion.button>
                            ))}
                          </div>
                        </div>

                        {/* Get Recommendation Button */}
                        {websiteType && monthlyVisitors && !recommendationMade && (
                          <motion.button
                            onClick={applyRecommendation}
                            disabled={isRecommending}
                            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: isRecommending ? 1 : 1.02 }}
                            whileTap={{ scale: isRecommending ? 1 : 0.98 }}
                          >
                            {isRecommending ? (
                              <>
                                <motion.div
                                  className="w-3 h-3 border-2 border-white border-t-transparent rounded-full"
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                />
                                Analyzing...
                              </>
                            ) : (
                              <>
                                <Check className="w-3 h-3" />
                                Get Recommendation
                              </>
                            )}
                          </motion.button>
                        )}

                        {/* Compact Recommendation Result */}
                        {recommendationMade && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                              <span className="text-xs font-semibold text-green-900">Perfect Match!</span>
                              <div className="px-1.5 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                                {getRecommendation()?.confidence}%
                              </div>
                            </div>
                            <p className="text-xs text-green-800 mb-2">
                              {getRecommendation()?.reason}
                            </p>
                            <button
                              onClick={() => {
                                setShowAIRecommendation(false);
                                setWebsiteType("");
                                setMonthlyVisitors("");
                                setRecommendationMade(false);
                              }}
                              className="text-xs text-green-700 hover:text-green-800 font-medium"
                            >
                              ← Try again
                            </button>
                          </motion.div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Center: Configuration Panel (5 columns) */}
            <motion.div 
              className="lg:col-span-5"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="bg-white/70 backdrop-blur-sm border border-gray-200/50 rounded-2xl p-5 shadow-lg h-full">
                
                {/* Configuration Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl">
                    {activeCard === "perday" && <Zap className="w-5 h-5 text-purple-600" />}
                    {activeCard === "shared" && <Globe className="w-5 h-5 text-green-600" />}
                    {activeCard === "cloud" && <Server className="w-5 h-5 text-orange-600" />}
                    {activeCard === "wordpress" && <Shield className="w-5 h-5 text-blue-600" />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {activeCard === "perday" ? "Per-Day Hosting" :
                       activeCard === "shared" ? "Shared Hosting" :
                       activeCard === "cloud" ? "Cloud Hosting" : "WordPress Hosting"}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {activeCard === "perday" ? "Perfect for events & launches" :
                       activeCard === "shared" ? "Most popular choice" :
                       activeCard === "cloud" ? "High-performance solution" : "WordPress optimized"}
                    </p>
                  </div>
                </div>

                {/* Apple-inspired Minimal Elements */}
                {(activeCard === "shared" || activeCard === "cloud" || activeCard === "wordpress") && (
                  <div className="text-center mb-6 py-4">
                    <p className="text-sm text-gray-500 font-medium mb-4" style={{ color: '#6B7280' }}>
                      {activeCard === "shared" ? "Built for speed. Ready to grow." :
                       activeCard === "cloud" ? "Power without limits." :
                       "WordPress, perfected."}
                    </p>
                    
                    {/* Progress Indicator */}
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <div className={`h-0.5 w-8 rounded-full transition-all duration-300 ${
                        activeCard === "shared" ? "bg-green-500" :
                        activeCard === "cloud" ? "bg-orange-500" :
                        "bg-blue-500"
                      }`}></div>
                      <div className="h-0.5 w-8 bg-gray-300 rounded-full"></div>
                      <div className="h-0.5 w-8 bg-gray-300 rounded-full"></div>
                      <div className="h-0.5 w-8 bg-gray-300 rounded-full"></div>
                    </div>
                    
                    {/* Stage Labels */}
                    <div className="flex items-center justify-center gap-6 text-xs">
                      <span className={`transition-colors ${
                        activeCard === "shared" ? "text-green-600 font-medium" :
                        activeCard === "cloud" ? "text-orange-600 font-medium" :
                        "text-blue-600 font-medium"
                      }`}>
                        {activeCard === "shared" ? "Starter" :
                         activeCard === "cloud" ? "Performance" :
                         "Starter"}
                      </span>
                      <span className="text-gray-400">
                        {activeCard === "shared" ? "Growth" :
                         activeCard === "cloud" ? "Pro" :
                         "Creator"}
                      </span>
                      <span className="text-gray-400">
                        {activeCard === "shared" ? "Scale" :
                         activeCard === "cloud" ? "Scale" :
                         "Business"}
                      </span>
                      <span className="text-gray-400">Enterprise</span>
                    </div>
                  </div>
                )}

                {/* Resource Monitor - Inline */}
                <div className="mb-4 p-3 bg-gray-50/50 rounded-xl border border-gray-200/50">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <h5 className="text-xs font-semibold text-gray-900">Resource Monitor</h5>
                  </div>
                  
                  <div className={`grid gap-4 ${activeCard === "perday" ? "grid-cols-1" : "grid-cols-2"}`}>
                    {/* Memory */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-gray-600">Memory</span>
                        <span className="text-xs text-blue-600 font-semibold">
                          {activeCard === "cloud" ? 
                            (cloudPlan[0] === 3 ? `${parseInt(cloudPlans[cloudPlan[0]].ram.split(' ')[0]) + cloudRam[0]} GB` : cloudPlans[cloudPlan[0]].ram) :
                           activeCard === "shared" ? `${Math.min((sharedPlan[0] + 1) * 2, 8)} GB` :
                           activeCard === "wordpress" ? `${Math.min((wordpressPlan[0] + 1) * 4, 16)} GB` : 
                           `${Math.min((perdayDays[0] / 5) + 1, 4)} GB`}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(6)].map((_, i) => (
                          <motion.div
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                              i < (activeCard === "cloud" ? Math.min(cloudPlan[0] + cloudRam[0] / 3, 6) :
                                   activeCard === "shared" ? Math.min(sharedPlan[0] + 1, 6) :
                                   activeCard === "wordpress" ? Math.min(wordpressPlan[0] + 2, 6) :
                                   Math.min(Math.floor(perdayDays[0] / 5) + 1, 6))
                                ? "bg-gradient-to-br from-blue-400 to-blue-600" 
                                : "bg-gray-200"
                            }`}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: i * 0.05, type: "spring" }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Storage - Only show for non-perday hosting */}
                    {activeCard !== "perday" && (
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-gray-600">Storage</span>
                          <span className="text-xs text-green-600 font-semibold">
                            {activeCard === "cloud" ? cloudPlans[cloudPlan[0]].storage :
                             activeCard === "shared" ? sharedPlans[sharedPlan[0]].storage :
                             `${(wordpressPlan[0] + 1) * 25} GB`}
                          </span>
                        </div>
                        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ 
                              width: activeCard === "cloud" ? `${Math.min((cloudPlan[0] + 1) * 20, 100)}%` :
                                     activeCard === "shared" ? `${Math.min((sharedPlan[0] + 1) * 25, 100)}%` :
                                     `${Math.min((wordpressPlan[0] + 1) * 30, 100)}%`
                            }}
                            transition={{ duration: 1, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Dynamic Configuration Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCard}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-4"
                  >
                    
                    {/* Per-Day Controls */}
                    {activeCard === "perday" && (
                      <>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
                            <motion.div 
                              className="text-xl font-bold text-purple-900 mb-1"
                              key={perdayDays[0]}
                              initial={{ scale: 1.2, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ type: "spring" }}
                            >
                              {perdayDays[0]}
                            </motion.div>
                            <div className="text-xs text-purple-600">day{perdayDays[0] > 1 ? 's' : ''}</div>
                          </div>
                          <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <motion.div 
                              className="text-xl font-bold text-blue-900 mb-1"
                              key={perdayDays[0]}
                              initial={{ scale: 1.2, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ type: "spring", delay: 0.1 }}
                            >
                              ${(() => {
                                const n = Math.max(1, Math.min(perdayDays[0], 30));
                                const f = 29.9 / 30;
                                const r = 0.75;
                                const dailyRate = f + (2.99 - f) * Math.pow(r, n - 1);
                                return Math.round(dailyRate * 100) / 100;
                              })()}
                            </motion.div>
                            <div className="text-xs text-blue-600">per day</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <motion.div 
                              className="text-xl font-bold text-gray-900 mb-1"
                              key={calculatePerdayPrice()}
                              initial={{ scale: 1.2, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ type: "spring", delay: 0.2 }}
                            >
                              ${calculatePerdayPrice()}
                            </motion.div>
                            <div className="text-xs text-gray-600">total cost</div>
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                          <Slider
                            value={perdayDays}
                            onValueChange={(value) => handlePerdayChange(() => setPerdayDays(value))}
                            min={1}
                            max={30}
                            step={1}
                            className="mb-2"
                          />
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>1 day</span>
                            <span>30 days</span>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-3">Choose Template</label>
                          
                          {/* Template Slider */}
                          <div className="relative">
                            {/* Navigation Buttons */}
                            <div className="flex items-center gap-3">
                              <motion.button
                                onClick={prevTemplate}
                                className="flex-shrink-0 p-2.5 bg-white border border-gray-200 hover:border-gray-300 rounded-xl transition-all duration-200 hover:shadow-md group"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <ChevronLeft className="w-4 h-4 text-gray-600 group-hover:text-gray-900 transition-colors" />
                              </motion.button>

                              {/* Template Card */}
                              <div className="flex-1 min-w-0">
                                <AnimatePresence mode="wait">
                                  <motion.div
                                    key={selectedTemplate}
                                    initial={{ opacity: 0, x: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, x: 0, scale: 1 }}
                                    exit={{ opacity: 0, x: -20, scale: 0.95 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                  >
                                    {(() => {
                                      const template = eventTemplates[selectedTemplate];
                                      
                                      // Template-specific styling
                                      const getTemplateStyle = (templateId: string) => {
                                        switch (templateId) {
                                          case 'event':
                                            return {
                                              gradient: 'from-emerald-400 via-teal-500 to-cyan-600',
                                              accent: 'bg-emerald-100 border-emerald-300',
                                              icon: 'text-emerald-600'
                                            };
                                          case 'conference':
                                            return {
                                              gradient: 'from-blue-400 via-indigo-500 to-purple-600',
                                              accent: 'bg-blue-100 border-blue-300',
                                              icon: 'text-blue-600'
                                            };
                                          case 'campaign':
                                            return {
                                              gradient: 'from-orange-400 via-red-500 to-pink-600',
                                              accent: 'bg-orange-100 border-orange-300',
                                              icon: 'text-orange-600'
                                            };
                                          case 'birthday':
                                            return {
                                              gradient: 'from-pink-400 via-rose-500 to-red-500',
                                              accent: 'bg-pink-100 border-pink-300',
                                              icon: 'text-pink-600'
                                            };
                                          case 'wedding':
                                            return {
                                              gradient: 'from-rose-400 via-pink-500 to-purple-500',
                                              accent: 'bg-rose-100 border-rose-300',
                                              icon: 'text-rose-600'
                                            };
                                          case 'portfolio':
                                            return {
                                              gradient: 'from-gray-400 via-slate-500 to-zinc-600',
                                              accent: 'bg-gray-100 border-gray-300',
                                              icon: 'text-gray-600'
                                            };
                                          default:
                                            return {
                                              gradient: 'from-purple-400 via-violet-500 to-indigo-600',
                                              accent: 'bg-purple-100 border-purple-300',
                                              icon: 'text-purple-600'
                                            };
                                        }
                                      };

                                      const style = getTemplateStyle(template.id);

                                      return (
                                        <div className={`relative group p-4 rounded-xl border-2 ${style.accent} shadow-lg`}>
                                          {/* Abstract Thumbnail */}
                                          <div className="relative h-16 mb-3 rounded-lg overflow-hidden">
                                            <div className={`absolute inset-0 bg-gradient-to-br ${style.gradient} opacity-20`}></div>
                                            
                                            {/* Template-specific abstract design */}
                                            {template.id === 'event' && (
                                              <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="grid grid-cols-3 gap-1 w-10 h-8">
                                                  {[...Array(6)].map((_, i) => (
                                                    <div key={i} className={`rounded-sm ${i === 2 ? 'bg-emerald-500' : 'bg-emerald-300'} opacity-60`}></div>
                                                  ))}
                                                </div>
                                              </div>
                                            )}
                                            
                                            {template.id === 'conference' && (
                                              <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="relative">
                                                  <div className="w-10 h-5 bg-blue-400 rounded-sm opacity-60"></div>
                                                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-3 bg-blue-600 opacity-60"></div>
                                                </div>
                                              </div>
                                            )}
                                            
                                            {template.id === 'campaign' && (
                                              <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="relative">
                                                  <div className="w-8 h-8 border-2 border-orange-400 rounded-full opacity-60"></div>
                                                  <div className="absolute top-1.5 left-1.5 w-5 h-5 bg-orange-500 rounded-full opacity-40"></div>
                                                </div>
                                              </div>
                                            )}
                                            
                                            {template.id === 'birthday' && (
                                              <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="flex gap-1">
                                                  {[...Array(3)].map((_, i) => (
                                                    <div key={i} className={`w-2 h-6 bg-pink-400 rounded-full opacity-60 transform ${i === 1 ? 'scale-110' : ''}`}></div>
                                                  ))}
                                                </div>
                                              </div>
                                            )}
                                            
                                            {template.id === 'wedding' && (
                                              <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-6 h-6 bg-rose-400 rounded-full opacity-60 relative">
                                                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-rose-300 rounded-full opacity-80"></div>
                                                </div>
                                              </div>
                                            )}
                                            
                                            {template.id === 'portfolio' && (
                                              <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="grid grid-cols-2 gap-1 w-8 h-6">
                                                  {[...Array(4)].map((_, i) => (
                                                    <div key={i} className="bg-gray-400 rounded-sm opacity-60"></div>
                                                  ))}
                                                </div>
                                              </div>
                                            )}
                                            
                                            {/* Shimmer effect */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
                                          </div>

                                          {/* Template Info */}
                                          <div className="text-center">
                                            <div className={`inline-flex items-center justify-center w-6 h-6 rounded-full mb-2 ${style.accent}`}>
                                              {React.createElement(template.icon, { 
                                                className: `w-4 h-4 ${style.icon}`
                                              })}
                                            </div>
                                            <div className={`text-sm font-medium ${style.icon} mb-1`}>
                                              {template.name}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                              {template.description}
                                            </div>
                                          </div>

                                          {/* Selection indicator */}
                                          <motion.div
                                            className="absolute -top-2 -right-2 w-5 h-5 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg"
                                            initial={{ scale: 0, rotate: -180 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                          >
                                            <Check className="w-3 h-3 text-white" />
                                          </motion.div>
                                        </div>
                                      );
                                    })()}
                                  </motion.div>
                                </AnimatePresence>
                              </div>

                              <motion.button
                                onClick={nextTemplate}
                                className="flex-shrink-0 p-2.5 bg-white border border-gray-200 hover:border-gray-300 rounded-xl transition-all duration-200 hover:shadow-md group"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-900 transition-colors" />
                              </motion.button>
                            </div>

                            {/* Pagination Dots */}
                            <div className="flex items-center justify-center gap-1.5 mt-4">
                              {eventTemplates.map((_, index) => (
                                <motion.button
                                  key={index}
                                  onClick={() => handlePerdayChange(() => setSelectedTemplate(index))}
                                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                                    selectedTemplate === index 
                                      ? 'bg-purple-500 w-6' 
                                      : 'bg-gray-300 hover:bg-gray-400'
                                  }`}
                                  whileHover={{ scale: 1.2 }}
                                  whileTap={{ scale: 0.9 }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {/* Shared Controls */}
                    {activeCard === "shared" && (
                      <>
                        <div className="text-center p-2 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-lg">
                          <div className="text-sm font-medium text-emerald-900">Most Popular Choice</div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="text-2xl font-bold text-gray-900 mb-1">{sharedPlans[sharedPlan[0]].websites}</div>
                            <div className="text-xs text-gray-600">Website{sharedPlans[sharedPlan[0]].websites === 1 ? '' : 's'}</div>
                          </div>
                          <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
                            <div className="text-2xl font-bold text-green-900 mb-1">${sharedPlans[sharedPlan[0]].basePrice}</div>
                            <div className="text-xs text-green-600">per month</div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-medium text-gray-700">Plan</label>
                            <span className="text-sm font-semibold text-green-600">{sharedPlans[sharedPlan[0]].name}</span>
                          </div>
                          <Slider
                            value={sharedPlan}
                            onValueChange={(value) => handleSharedChange(() => setSharedPlan(value))}
                            min={0}
                            max={3}
                            step={1}
                            className="mb-2"
                          />
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Starter</span>
                            <span>Business</span>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Cloud Controls */}
                    {activeCard === "cloud" && (
                      <>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="text-lg font-bold text-gray-900">{cloudPlans[cloudPlan[0]].cpu}</div>
                            <div className="text-xs text-gray-600">CPU</div>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="text-lg font-bold text-gray-900">
                              {cloudPlan[0] === 3 ? 
                                `${parseInt(cloudPlans[cloudPlan[0]].ram.split(' ')[0]) + cloudRam[0]} GB` : 
                                cloudPlans[cloudPlan[0]].ram}
                            </div>
                            <div className="text-xs text-gray-600">RAM</div>
                          </div>
                          <div className="text-center p-2 bg-orange-50 rounded-lg border border-orange-200">
                            <div className="text-lg font-bold text-orange-900">${calculateCloudPrice()}</div>
                            <div className="text-xs text-orange-600">per month</div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-medium text-gray-700">Plan</label>
                            <span className="text-sm font-semibold text-orange-600">{cloudPlans[cloudPlan[0]].name}</span>
                          </div>
                          <Slider
                            value={cloudPlan}
                            onValueChange={(value) => handleCloudChange(() => {
                              // Reset Extra RAM when switching away from Enterprise
                              if (value[0] !== 3 && cloudRam[0] > 0) {
                                setCloudRam([0]);
                              }
                              setCloudPlan(value);
                            })}
                            min={0}
                            max={3}
                            step={1}
                            className="mb-2"
                          />
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Starter</span>
                            <span>Enterprise</span>
                          </div>
                        </div>

                        <motion.div
                          initial={{ opacity: 1, height: "auto" }}
                          animate={{ opacity: 1, height: "auto" }}
                          className={`space-y-2 transition-all duration-300 ${
                            cloudPlan[0] !== 3 ? 'opacity-50 pointer-events-none' : ''
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <label className={`text-sm font-medium transition-colors ${
                              cloudPlan[0] !== 3 ? 'text-gray-400' : 'text-gray-700'
                            }`}>
                              Extra RAM
                              {cloudPlan[0] !== 3 && (
                                <span className="text-xs text-gray-400 ml-1">(Enterprise only)</span>
                              )}
                            </label>
                            <span className={`text-sm font-semibold transition-colors ${
                              cloudPlan[0] !== 3 ? 'text-gray-400' : 'text-orange-600'
                            }`}>
                              +{cloudRam[0]} GB
                            </span>
                          </div>
                          <Slider
                            value={cloudRam}
                            onValueChange={(value) => handleCloudChange(() => {
                              // Auto-switch to Enterprise plan when Extra RAM is used
                              if (value[0] > 0 && cloudPlan[0] !== 3) {
                                setCloudPlan([3]);
                              }
                              setCloudRam(value);
                            })}
                            min={0}
                            max={12}
                            step={1}
                            disabled={cloudPlan[0] !== 3}
                          />
                        </motion.div>
                      </>
                    )}

                    {/* WordPress Controls */}
                    {activeCard === "wordpress" && (
                      <>
                        <motion.div 
                          className={`p-3 border rounded-lg transition-all ${
                            isManaged ? 'border-blue-200 bg-blue-50' : 'border-gray-200 bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-gray-900 text-sm">Managed Mode</div>
                              <div className="text-xs text-gray-600">
                                {isManaged ? "Auto updates & security" : "Self-managed"}
                              </div>
                            </div>
                            <Switch
                              checked={isManaged}
                              onCheckedChange={(checked) => handleWordPressChange(() => setIsManaged(checked))}
                            />
                          </div>
                        </motion.div>

                        <div className="grid grid-cols-3 gap-2">
                          <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="text-lg font-bold text-gray-900">{wordpressPlans[wordpressPlan[0]].sites}</div>
                            <div className="text-xs text-gray-600">Sites</div>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="text-lg font-bold text-gray-900">{wordpressPlans[wordpressPlan[0]].visits}</div>
                            <div className="text-xs text-gray-600">Visits/month</div>
                          </div>
                          <div className="text-center p-2 bg-blue-50 rounded-lg border border-blue-200">
                            <div className="text-lg font-bold text-blue-900">${calculateWordPressPrice()}</div>
                            <div className="text-xs text-blue-600">per month</div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-medium text-gray-700">Plan</label>
                            <span className="text-sm font-semibold text-blue-600">{wordpressPlans[wordpressPlan[0]].name}</span>
                          </div>
                          <Slider
                            value={wordpressPlan}
                            onValueChange={(value) => handleWordPressChange(() => setWordpressPlan(value))}
                            min={0}
                            max={2}
                            step={1}
                            className="mb-2"
                          />
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Starter</span>
                            <span>Scale</span>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Right: Pricing & Recommendations (3 columns) */}
            <motion.div 
              className="lg:col-span-3 space-y-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              
              {/* Price Display */}
              <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl p-5 shadow-xl relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 opacity-20">
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{ backgroundSize: "200% 200%" }}
                  />
                </div>

                <div className="relative z-10">
                  <div className="text-center mb-4">
                    <div className="text-xs text-gray-300 mb-1">Your Plan</div>
                    <motion.div 
                      className="text-lg mb-2"
                      key={getCurrentPlan()}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {getCurrentPlan()}
                    </motion.div>
                    
                    <motion.div 
                      className="text-4xl mb-1 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent"
                      key={getCurrentPrice()}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      ${getCurrentPrice()}
                    </motion.div>
                    
                    <div className="text-xs text-gray-300">
                      {activeCard === "perday" ? "total" : "per month"}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-2 mb-4">
                    {getCurrentSpecs().slice(0, 3).map((spec, index) => (
                      <motion.div 
                        key={spec}
                        className="flex items-center gap-2 text-xs"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center">
                          <Check className="w-2 h-2 text-white" />
                        </div>
                        <span className="text-gray-100">{spec}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button className="w-full bg-white text-gray-900 hover:bg-gray-100 border-0 py-3 text-sm rounded-xl">
                      {getActiveButtonText()}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                </div>
              </div>

              {/* AI Recommendations */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                  <h4 className="text-sm font-semibold text-indigo-900">AI Suggestions</h4>
                </div>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCard}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-2"
                  >
                    {activeCard === "perday" && (
                      <>
                        <p className="text-sm text-indigo-700">Perfect for events and launches</p>
                        <p className="text-xs text-indigo-600">💡 Consider 14+ days for campaigns</p>
                      </>
                    )}
                    {activeCard === "shared" && (
                      <>
                        <p className="text-sm text-indigo-700">Great starter choice</p>
                        <p className="text-xs text-indigo-600">🚀 Upgrade to Pro for more sites</p>
                      </>
                    )}
                    {activeCard === "cloud" && (
                      <>
                        <p className="text-sm text-indigo-700">Enterprise-grade performance</p>
                        <p className="text-xs text-indigo-600">⚡ Add RAM for heavy workloads</p>
                      </>
                    )}
                    {activeCard === "wordpress" && (
                      <>
                        <p className="text-sm text-indigo-700">WordPress optimized</p>
                        <p className="text-xs text-indigo-600">🔧 Enable managed for auto updates</p>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Growth Timeline */}
              <div className="bg-white/70 backdrop-blur-sm border border-gray-200/50 rounded-2xl p-4 shadow-lg">
                <h4 className="font-semibold text-gray-900 mb-3 text-sm">Growth Path</h4>
                <div className="space-y-3">
                  {[
                    { stage: "Launch", active: true },
                    { stage: "Growth", active: activeCard === "shared" || activeCard === "cloud" || activeCard === "wordpress" },
                    { stage: "Scale", active: activeCard === "cloud" || activeCard === "wordpress" },
                    { stage: "Enterprise", active: activeCard === "cloud" && cloudPlan[0] === 3 }
                  ].map((item, index) => (
                    <motion.div 
                      key={item.stage}
                      className={`flex items-center gap-2 p-2 rounded-lg transition-all ${
                        item.active ? "bg-purple-50 border border-purple-200" : "bg-gray-50"
                      }`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className={`w-2 h-2 rounded-full ${
                        item.active ? "bg-purple-500" : "bg-gray-300"
                      }`} />
                      <span className={`text-xs font-medium ${
                        item.active ? "text-purple-900" : "text-gray-600"
                      }`}>
                        {item.stage}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>


      </div>
    </TooltipProvider>
  );
}