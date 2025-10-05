import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Star, CheckCircle, ExternalLink, Calendar, Quote } from "lucide-react";
import { useState } from "react";

// Function to truncate text to approximately 3 lines
const truncateToThreeLines = (text: string, maxLength: number = 180): string => {
  if (text.length <= maxLength) return text;
  
  // Find the last complete word within the limit
  let truncated = text.substring(0, maxLength);
  const lastSpaceIndex = truncated.lastIndexOf(' ');
  
  if (lastSpaceIndex > 0) {
    truncated = truncated.substring(0, lastSpaceIndex);
  }
  
  return truncated + '...';
};

const testimonials = [
  {
    id: "tp-001",
    name: "David Chen",
    role: "CTO & Co-founder", 
    company: "CloudScale Technologies",
    companySize: "50-100 employees",
    location: "San Francisco, CA",
    content: "After migrating to Vercaa, our SaaS platform response times improved by 65%. The auto-scaling handled our Black Friday traffic surge flawlessly. Their DevOps support optimized our deployment pipeline perfectly.",
    rating: 5,
    verified: true,
    date: "December 8, 2024",
    useCase: "SaaS Application Hosting",
    metrics: "65% faster response times, 99.99% uptime",
    trustpilotId: "cloudscale-tech-review"
  },
  {
    id: "tp-002",
    name: "Sarah Martinez",
    role: "Marketing Director",
    company: "EcoCommerce Solutions", 
    companySize: "100-250 employees",
    location: "Austin, TX",
    content: "Our e-commerce site was struggling with slow load times during peak hours. Since switching to Vercaa's cloud hosting, page load speed decreased from 4.2s to 1.1s. Customer satisfaction increased by 40%.",
    rating: 5,
    verified: true,
    date: "November 22, 2024",
    useCase: "E-commerce Platform",
    metrics: "73% faster load times, 28% higher conversion",
    trustpilotId: "ecocommerce-review"
  },
  {
    id: "tp-003",
    name: "Marcus Johnson",
    role: "Senior Full-Stack Developer",
    company: "Innovate Digital Agency",
    companySize: "25-50 employees",
    location: "New York, NY",
    content: "Managing 40+ client websites was a nightmare with our previous host. Vercaa's white-label solution and staging environments changed everything. Git integration saves me hours weekly.",
    rating: 5,
    verified: true,
    date: "November 15, 2024",
    useCase: "Agency Multi-site Management",
    metrics: "Managing 40+ sites, 90% time savings",
    trustpilotId: "innovate-digital-review"
  },
  {
    id: "tp-004",
    name: "Lisa Thompson",
    role: "Operations Manager",
    company: "MedTech Solutions Inc.",
    companySize: "200+ employees",
    location: "Boston, MA",
    content: "HIPAA compliance was our biggest concern when choosing a hosting provider. Vercaa not only met all requirements but exceeded them. Patient portal uptime has been 99.98% for 8 months straight.",
    rating: 5,
    verified: true,
    date: "October 28, 2024",
    useCase: "Healthcare HIPAA Compliance",
    metrics: "99.98% uptime, Full HIPAA compliance",
    trustpilotId: "medtech-solutions-review"
  },
  {
    id: "tp-005",
    name: "Alex Rivera",
    role: "Lead WordPress Developer",
    company: "Creative Studios Pro",
    companySize: "10-25 employees",
    location: "Los Angeles, CA",
    content: "The managed WordPress hosting is incredible. Automatic updates, malware scanning, and performance optimization happen seamlessly. Client sites load 3x faster with zero security incidents.",
    rating: 5,
    verified: true,
    date: "October 12, 2024",
    useCase: "WordPress Development Agency",
    metrics: "3x faster sites, Zero security incidents",
    trustpilotId: "creative-studios-review"
  },
  {
    id: "tp-006",
    name: "Robert Kim",
    role: "DevOps Engineer",
    company: "FinanceFlow Systems",
    companySize: "100+ employees",
    location: "Seattle, WA",
    content: "Setting up our multi-region deployment was surprisingly straightforward. Infrastructure scales automatically based on demand with real-time insights. Handled 50,000 concurrent users without breaking a sweat.",
    rating: 5,
    verified: true,
    date: "September 30, 2024",
    useCase: "Enterprise Multi-region Deployment",
    metrics: "50K concurrent users, Auto-scaling",
    trustpilotId: "financeflow-review"
  }
];

// TrustPilot Logo Component
const TrustPilotLogo = () => (
  <svg width="80" height="20" viewBox="0 0 80 20" className="inline">
    <rect width="80" height="20" rx="4" fill="#00B67A"/>
    <text x="40" y="14" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
      Trustpilot
    </text>
  </svg>
);

export function Testimonials() {
  // Duplicate testimonials for seamless infinite scroll
  const duplicatedTestimonials = [...testimonials, ...testimonials];
  
  // State to control animation pause/resume
  const [isAnimationPaused, setIsAnimationPaused] = useState(false);

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background via-muted/20 to-muted/40 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center space-y-6 mb-16">
          <div className="space-y-2">
            <h2 className="text-4xl font-medium">
              Trusted by People Worldwide
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real stories from real people who've transformed their online presence with Vercaa hosting solutions.
            </p>
          </div>
        </div>
        
        {/* Sliding Testimonials */}
        <div className="relative">
          <div 
            className={`flex gap-8 animate-slide-right-to-left ${isAnimationPaused ? 'paused' : ''}`}
            style={{
              width: `${duplicatedTestimonials.length * 400}px`
            }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <Card 
                key={`${testimonial.id}-${index}`}
                className="flex-none w-[380px] p-8 border border-border/50 shadow-lg bg-background/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative group"
                onMouseEnter={() => setIsAnimationPaused(true)}
                onMouseLeave={() => setIsAnimationPaused(false)}
              >
                {/* Verified Badge */}
                {testimonial.verified && (
                  <div className="absolute -top-3 -right-3">
                    <Badge className="bg-green-500 text-white px-3 py-1 shadow-lg">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Rating and Date */}
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {testimonial.date}
                    </div>
                  </div>

                  {/* Use Case Badge */}
                  <Badge variant="secondary" className="text-xs">
                    {testimonial.useCase}
                  </Badge>
                  
                  {/* Quote Icon and Content */}
                  <div className="space-y-4">
                    <Quote className="w-8 h-8 text-primary/30" />
                    <p className="text-muted-foreground leading-relaxed relative">
                      {truncateToThreeLines(testimonial.content)}
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-xs font-medium text-green-800">Key Results:</div>
                    <div className="text-sm text-green-700">{testimonial.metrics}</div>
                  </div>
                  
                  {/* Customer Info - No Avatar */}
                  <div className="space-y-2">
                    <div>
                      <p className="font-medium text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-primary">{testimonial.company}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{testimonial.companySize}</span>
                        <span>•</span>
                        <span>{testimonial.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Trustpilot Link */}
                  <div className="pt-4 border-t border-border/30">
                    <a 
                      href={`https://www.trustpilot.com/reviews/${testimonial.trustpilotId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between group/link hover:bg-muted/50 p-2 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <TrustPilotLogo />
                        <span className="text-sm text-muted-foreground group-hover/link:text-foreground transition-colors">
                          Read full review
                        </span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover/link:text-foreground transition-colors" />
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 space-y-6">
          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-2">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-medium">4.6/5 on Trustpilot</span>
          </div>
          
          <a 
            href="https://www.trustpilot.com/review/vercaa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary/5 rounded-full border border-primary/20 hover:bg-primary/10 transition-colors group"
          >
            <span className="text-sm font-medium group-hover:text-primary transition-colors">Check all our reviews on</span>
            <TrustPilotLogo />
            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        </div>
      </div>
    </section>
  );
}