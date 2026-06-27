import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { CheckCircle, Circle, Package, Truck, Home } from 'lucide-react'

export default function OrderTrackingPage({ params }: { params: { orderId: string } }) {
  const steps = [
    { icon: CheckCircle, label: 'Order Confirmed', date: 'Jun 20, 2024', completed: true },
    { icon: CheckCircle, label: 'Processing', date: 'Jun 21, 2024', completed: true },
    { icon: Package, label: 'Shipped', date: 'Jun 22, 2024', completed: true, active: true },
    { icon: Truck, label: 'In Transit', date: 'Expected Jun 25', completed: false },
    { icon: Home, label: 'Delivered', date: 'Expected Jun 26', completed: false },
  ]

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Track Order</h1>
          <p className="text-muted-foreground">Order ID: {params.orderId}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Shipping Status</CardTitle>
            <CardDescription>Your package is on its way</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`p-3 rounded-full ${
                        step.completed ? 'bg-accent text-accent-foreground' :
                        step.active ? 'bg-accent/20 text-accent' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`h-12 w-1 my-2 ${
                          step.completed ? 'bg-accent' : 'bg-muted'
                        }`} />
                      )}
                    </div>
                    <div className="pt-1">
                      <p className={`font-semibold ${
                        step.completed ? 'text-foreground' : 'text-muted-foreground'
                      }`}>
                        {step.label}
                      </p>
                      <p className="text-sm text-muted-foreground">{step.date}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Delivery Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Carrier</p>
              <p className="font-semibold text-foreground">FedEx</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Tracking Number</p>
              <p className="font-semibold text-foreground">TRK-7PIJBAP5V</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
              <p className="font-semibold text-foreground">June 26, 2024</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
