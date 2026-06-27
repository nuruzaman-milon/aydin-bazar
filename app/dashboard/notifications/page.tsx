import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Package, ShoppingBag, Tag, User } from 'lucide-react'

export default function NotificationsPage() {
  const notifications = [
    { id: 1, icon: Package, title: 'Order Shipped', message: 'Your order #ORD-001 has been shipped', date: '2 hours ago', read: false },
    { id: 2, icon: ShoppingBag, title: 'Purchase Confirmed', message: 'Your order #ORD-002 has been confirmed', date: '1 day ago', read: true },
    { id: 3, icon: Tag, title: 'New Coupon Available', message: 'Get 20% off with coupon code SUMMER20', date: '3 days ago', read: true },
    { id: 4, icon: User, title: 'Profile Updated', message: 'Your account information has been updated', date: '1 week ago', read: true },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
        <p className="text-muted-foreground">Stay updated with your orders and account</p>
      </div>

      <div className="space-y-3">
        {notifications.map((notif) => {
          const Icon = notif.icon
          return (
            <Card key={notif.id} className={notif.read ? '' : 'border-accent bg-accent/5'}>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${notif.read ? 'bg-muted' : 'bg-accent/20'}`}>
                    <Icon className={notif.read ? 'w-5 h-5 text-muted-foreground' : 'w-5 h-5 text-accent'} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{notif.title}</p>
                    <p className="text-sm text-muted-foreground">{notif.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">{notif.date}</p>
                  </div>
                  {!notif.read && (
                    <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0 mt-2" />
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
