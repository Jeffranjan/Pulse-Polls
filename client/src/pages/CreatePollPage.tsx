import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

export function CreatePollPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Create New Poll</h1>
        <p className="text-muted-foreground">Design your poll and start collecting responses</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Poll Details</CardTitle>
          <CardDescription>Enter the basic information for your poll</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-medium">
              Poll Title
            </label>
            <Input id="title" placeholder="What's your question?" />
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-medium">
              Description (Optional)
            </label>
            <textarea
              id="description"
              className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              placeholder="Add more context to your poll..."
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Poll Type</label>
            <div className="grid gap-4 md:grid-cols-2">
              <PollTypeCard title="Single Choice" description="Respondents can select one option" />
              <PollTypeCard
                title="Multiple Choice"
                description="Respondents can select multiple options"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button variant="outline">Cancel</Button>
            <Button>Create Poll</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface PollTypeCardProps {
  title: string;
  description: string;
}

function PollTypeCard({ title, description }: PollTypeCardProps) {
  return (
    <div className="cursor-pointer rounded-lg border p-4 transition-colors hover:border-primary">
      <h3 className="mb-1 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
