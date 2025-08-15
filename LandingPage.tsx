import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Users, 
  DollarSign, 
  PieChart, 
  Shield, 
  Smartphone,
  Award,
  ArrowRight,
  CheckCircle,
  Zap
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: Users,
      title: 'Group Management',
      description: 'Easily create and manage expense groups for trips, roommates, and events.'
    },
    {
      icon: PieChart,
      title: 'Smart Analytics',
      description: 'Visualize spending patterns with beautiful charts and insights.'
    },
    {
      icon: Award,
      title: 'Generous Payer Badge',
      description: 'Recognize the most generous group member with special badges.'
    },
    {
      icon: Smartphone,
      title: 'UPI Integration',
      description: 'Seamless payments with UPI Pay Now integration for instant settlements.'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your data is secure with auto-delete options and privacy controls.'
    },
    {
      icon: Zap,
      title: 'Smart Reminders',
      description: 'WhatsApp and email reminders to keep everyone on track.'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'College Student',
      content: 'Perfect for managing dorm expenses with roommates!'
    },
    {
      name: 'Raj Patel',
      role: 'Travel Enthusiast',
      content: 'Makes group trips stress-free. Love the UPI integration!'
    },
    {
      name: 'Anita Kumar',
      role: 'Working Professional',
      content: 'The generous payer badge is such a fun motivator!'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <Badge className="mb-4 animate-slide-in">
              ✨ Now with UPI Pay Integration
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-slide-in">
              Split Expenses
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Share Smiles
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-slide-in">
              The modern way to manage group expenses. Perfect for students, travelers, and roommates. 
              Track, split, and settle with ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in">
              <Button 
                size="lg" 
                onClick={onGetStarted}
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                See How It Works
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-success mr-2" />
                Free forever
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-success mr-2" />
                No credit card
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-success mr-2" />
                Privacy first
              </div>
            </div>
          </div>

          {/* Hero Image Placeholder */}
          <div className="mt-16 relative">
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 backdrop-blur-sm border">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-48">
                <div className="bg-card rounded-lg p-4 shadow-sm animate-pulse-custom">
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-6 bg-primary/20 rounded"></div>
                </div>
                <div className="bg-card rounded-lg p-4 shadow-sm animate-pulse-custom" style={{ animationDelay: '0.2s' }}>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-6 bg-accent/20 rounded"></div>
                </div>
                <div className="bg-card rounded-lg p-4 shadow-sm animate-pulse-custom" style={{ animationDelay: '0.4s' }}>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-6 bg-warning/20 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything you need to manage group expenses
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From creating groups to settling payments, SplitX makes expense sharing simple and fun.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Loved by thousands of users
            </h2>
            <p className="text-lg text-muted-foreground">
              See what our users say about SplitX
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to simplify your group expenses?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of users who trust SplitX for their expense management needs.
          </p>
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
          >
            Start Splitting Now
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}