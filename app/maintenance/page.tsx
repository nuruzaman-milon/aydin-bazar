import { Wrench, Clock } from 'lucide-react'

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <Wrench className="w-16 h-16 text-accent mx-auto mb-4 animate-bounce" />
        <h1 className="text-3xl font-bold text-foreground mb-2">Under Maintenance</h1>
        <p className="text-muted-foreground mb-8">
          We&apos;re currently performing scheduled maintenance to improve your experience.
        </p>
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-8">
          <div className="flex items-center gap-2 text-accent font-medium">
            <Clock className="w-4 h-4" />
            Expected return: 2:00 AM EST
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Thank you for your patience. We&apos;ll be back online shortly with improvements and new features.
        </p>
      </div>
    </div>
  )
}
