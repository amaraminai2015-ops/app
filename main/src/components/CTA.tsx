import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Shield, Sparkles, Zap, CheckCircle } from "lucide-react";

export function CTA() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setEmail("");
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-white via-slate-50/30 to-white">
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="signup-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="text-center space-y-12"
            >
              {/* Header Section */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex justify-center"
                >
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#a83fff]/10 to-[#663399]/10 rounded-2xl flex items-center justify-center">
                      <Mail className="w-8 h-8 text-[#663399]" />
                    </div>
                    <motion.div
                      className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#a83fff] to-[#663399] rounded-full flex items-center justify-center"
                      animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 10, -10, 0]
                      }}
                      transition={{ 
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <Sparkles className="w-4 h-4 text-white" />
                    </motion.div>
                  </div>
                </motion.div>

                <div className="space-y-4">
                  <h2 className="text-4xl lg:text-5xl font-medium leading-tight bg-gradient-to-br from-[#030213] via-[#663399] to-[#a83fff] bg-clip-text text-transparent">
                    Stay ahead of the curve
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                    We're not like other companies. No spam, no marketing noise, no weekly promotions cluttering your inbox.
                  </p>
                </div>

                {/* Trust Indicators */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex flex-wrap justify-center gap-6 text-sm"
                >
                  <div className="flex items-center gap-2 px-4 py-2 bg-white border border-emerald-200/50 rounded-full shadow-sm">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700 font-medium">No spam, ever</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-200/50 rounded-full shadow-sm">
                    <Zap className="w-4 h-4 text-blue-600" />
                    <span className="text-blue-700 font-medium">Tech innovations only</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white border border-purple-200/50 rounded-full shadow-sm">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span className="text-purple-700 font-medium">Meaningful updates</span>
                  </div>
                </motion.div>
              </div>

              {/* What You'll Get Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-gradient-to-br from-slate-50/80 to-white border border-slate-200/50 rounded-2xl p-8 shadow-sm"
              >
                <h3 className="text-lg font-medium text-[#663399] mb-6">
                  Here's what you'll actually receive:
                </h3>
                <div className="grid md:grid-cols-3 gap-6 text-left">
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-emerald-600" />
                    </div>
                    <h4 className="font-medium text-foreground">Innovation Insights</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Early access to groundbreaking features and technologies we're developing
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                      <Shield className="w-4 h-4 text-blue-600" />
                    </div>
                    <h4 className="font-medium text-foreground">Platform Updates</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Transparent updates on infrastructure improvements and new capabilities
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-purple-600" />
                    </div>
                    <h4 className="font-medium text-foreground">Exclusive Previews</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Behind-the-scenes look at how we're revolutionizing hosting technology
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Email Form */}
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                onSubmit={handleSubmit}
                className="max-w-md mx-auto space-y-4"
              >
                <div className="relative">
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-6 py-4 text-base bg-input-background border border-border hover:border-slate-300 focus:border-[#a83fff] focus:ring-4 focus:ring-[#a83fff]/10 rounded-lg shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300 placeholder:text-muted-foreground/60"
                    required
                  />
                  <motion.div
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: email ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                  </motion.div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={!email || isLoading}
                  className="w-full py-4 text-base bg-gradient-to-r from-[#a83fff] to-[#663399] hover:from-[#a83fff]/90 hover:to-[#663399]/90 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    "Join the Innovation Journey"
                  )}
                </Button>
              </motion.form>

              {/* Footer Message */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              >
                We respect your inbox. Unsubscribe anytime with one click. 
                <br />
                <span className="font-medium text-[#663399]">
                  Average: 1-2 meaningful emails per month.
                </span>
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="success-message"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="text-center space-y-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className="flex justify-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-emerald-600" />
                </div>
              </motion.div>

              <div className="space-y-4">
                <h2 className="text-4xl font-medium text-[#663399]">
                  Welcome aboard! 🚀
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  You're now part of our innovation community. Expect your first meaningful update soon – 
                  no fluff, just the revolutionary tech we're building.
                </p>
              </div>

              <Button
                onClick={resetForm}
                variant="outline"
                className="border-[#663399] text-[#663399] hover:bg-[#663399]/5"
              >
                Add Another Email
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}