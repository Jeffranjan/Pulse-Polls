import { Link } from 'react-router-dom';
import { PlusCircle, BarChart, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { EmptyState } from '@/components/common/EmptyState';

export function DashboardPage() {
  const polls = []; // TODO: Fetch polls from API

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Manage your polls and view analytics</p>
        </div>
        <Link to="/dashboard/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Poll
          </Button>
        </Link>
      </div>

      <div className="mb-8 grid gap-6 md:grid-cols-3">
        <StatCard icon={<BarChart className="h-5 w-5" />} title="Total Polls" value="0" />
        <StatCard icon={<Clock className="h-5 w-5" />} title="Active Polls" value="0" />
        <StatCard icon={<BarChart className="h-5 w-5" />} title="Total Responses" value="0" />
      </div>

      {polls.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <EmptyState
              icon={<BarChart className="h-12 w-12" />}
              title="No polls yet"
              description="Create your first poll to start collecting feedback"
              action={{
                label: 'Create Poll',
                onClick: () => (window.location.href = '/dashboard/create'),
              }}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* TODO: Map through polls */}
        </div>
      )}
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
}

function StatCard({ icon, title, value }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
