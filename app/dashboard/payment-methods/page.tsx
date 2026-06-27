import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Plus, Trash2, CheckCircle, CreditCard } from 'lucide-react'

export default function PaymentMethodsPage() {
  const paymentMethods = [
    { id: 1, type: 'Visa', lastFour: '4242', expiry: '12/25', isDefault: true },
    { id: 2, type: 'Mastercard', lastFour: '5555', expiry: '08/26', isDefault: false },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Payment Methods</h1>
          <p className="text-muted-foreground">Manage your saved payment methods</p>
        </div>
        <Button variant="primary" className="gap-2">
          <Plus className="w-4 h-4" />
          Add Card
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paymentMethods.map((method) => (
          <Card key={method.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-8 h-8 text-accent" />
                  <div>
                    <p className="font-semibold text-foreground">{method.type}</p>
                    <p className="text-sm text-muted-foreground">Ends in {method.lastFour}</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Expires {method.expiry}</p>
                {method.isDefault && (
                  <div className="flex items-center gap-1 text-xs text-accent font-medium">
                    <CheckCircle className="w-3 h-3" />
                    Default
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
