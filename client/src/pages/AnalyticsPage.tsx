import { Card, CardContent } from '@/components/ui/Card';
import { BarChart } from 'lucide-react';
import { EmptyState } from '@/components/common/EmptyState';

export function AnalyticsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">View insights and trends from your polls</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <EmptyState
            icon={<BarChart className="h-12 w-12" />}
            title="No analytics data yet"
            description="Create polls and collect responses to see analytics here"
          />
        </CardContent>
      </Card>
    </div>
  );
}
