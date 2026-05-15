import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { BarChart3, Users, Zap } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="mb-6 text-5xl font-bold tracking-tight">
          Create Polls & Gather Feedback
          <br />
          <span className="text-primary">In Seconds</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">
          Build beautiful polls, collect responses in real-time, and analyze results with powerful
          analytics. Perfect for teams, educators, and communities.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/register">
            <Button size="lg">Get Started Free</Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="outline">
              Sign In
            </Button>
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-24 grid gap-8 md:grid-cols-3"
      >
        <FeatureCard
          icon={<Zap className="h-8 w-8" />}
          title="Lightning Fast"
          description="Create and share polls in seconds. No complicated setup required."
        />
        <FeatureCard
          icon={<Users className="h-8 w-8" />}
          title="Real-time Results"
          description="Watch responses come in live with instant updates and notifications."
        />
        <FeatureCard
          icon={<BarChart3 className="h-8 w-8" />}
          title="Powerful Analytics"
          description="Gain insights with beautiful charts and detailed response breakdowns."
        />
      </motion.div>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="rounded-lg border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-4 text-primary">{icon}</div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
