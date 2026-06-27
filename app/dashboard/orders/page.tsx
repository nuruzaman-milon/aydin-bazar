import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Eye } from 'lucide-react'

export default function OrdersPage() {
  const orders = [
    { id: 'ORD-001', date: '2024-06-20', product: 'Premium Laptop', quantity: 1, total: '$999.00', status: 'Delivered' },
    { id: 'ORD-002', date: '2024-06-18', product: 'Wireless Headphones', quantity: 2, total: '$298.00', status: 'In Transit' },
    { id: 'ORD-003', date: '2024-06-15', product: 'USB-C Hub', quantity: 1, total: '$49.99', status: 'Processing' },
    { id: 'ORD-004', date: '2024-06-10', product: '4K Monitor', quantity: 1, total: '$399.00', status: 'Delivered' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">My Orders</h1>
        <p className="text-muted-foreground">View and manage all your orders</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order History</CardTitle>
          <CardDescription>All your orders and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <p className="font-semibold text-foreground">{order.id}</p>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                      order.status === 'In Transit' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{order.product} x {order.quantity}</p>
                  <p className="text-xs text-muted-foreground">{order.date}</p>
                </div>
                <div className="text-right mr-4">
                  <p className="font-semibold text-foreground">{order.total}</p>
                </div>
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
