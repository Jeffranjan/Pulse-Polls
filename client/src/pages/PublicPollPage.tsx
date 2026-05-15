import { useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function PublicPollPage() {
  const { id } = useParams();

  return (
    <div className="container mx-auto max-w-2xl px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Sample Poll Question</CardTitle>
          <CardDescription>Share your opinion by voting below</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <PollOption label="Option 1" />
            <PollOption label="Option 2" />
            <PollOption label="Option 3" />
          </div>
          <Button className="mt-6 w-full">Submit Vote</Button>
          <p className="mt-4 text-center text-sm text-muted-foreground">Poll ID: {id}</p>
        </CardContent>
      </Card>
    </div>
  );
}

interface PollOptionProps {
  label: string;
}

function PollOption({ label }: PollOptionProps) {
  return (
    <button className="w-full rounded-lg border p-4 text-left transition-colors hover:border-primary hover:bg-accent">
      {label}
    </button>
  );
}
