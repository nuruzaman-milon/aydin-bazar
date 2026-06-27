import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Copy, CheckCircle } from 'lucide-react'

export default function CouponsPage() {
  const coupons = [
    { code: 'SAVE20', discount: '20%', description: 'Save 20% on all orders', expiry: 'Valid till Dec 31, 2024', active: true },
    { code: 'SUMMER15', discount: '15%', description: 'Summer special discount', expiry: 'Valid till Aug 31, 2024', active: true },
    { code: 'WELCOME10', discount: '10%', description: 'Welcome discount for new members', expiry: 'Expired', active: false },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">My Coupons</h1>
        <p className="text-muted-foreground">View and manage your discount coupons</p>
      </div>

      <div className="space-y-4">
        {coupons.map((coupon) => (
          <Card key={coupon.code} className={coupon.active ? '' : 'opacity-50'}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold text-foreground mb-1">{coupon.discount}</p>
                  <p className="text-sm text-muted-foreground mb-2">{coupon.description}</p>
                  <p className="text-xs text-muted-foreground">{coupon.expiry}</p>
                </div>
                <div className="text-right">
                  <div className="mb-2 font-mono font-semibold text-foreground">{coupon.code}</div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="gap-2"
                    disabled={!coupon.active}
                  >
                    <Copy className="w-4 h-4" />
                    Copy Code
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
