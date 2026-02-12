import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StoryPage() {
  return (
    <div className="min-h-screen bg-background py-32 px-4">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-4xl font-headline">Our Story</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">This page is under construction. Check back soon for the full story of Suryavanshi Heritage.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
