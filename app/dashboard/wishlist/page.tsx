import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ShoppingCart, Trash2 } from 'lucide-react'

export default function WishlistPage() {
  const wishlistItems = [
    { id: 1, name: 'Premium Laptop', price: '$999.00', image: '💻' },
    { id: 2, name: 'Wireless Headphones', price: '$149.00', image: '🎧' },
    { id: 3, name: '4K Monitor', price: '$399.00', image: '🖥️' },
    { id: 4, name: 'Mechanical Keyboard', price: '$129.00', image: '⌨️' },
    { id: 5, name: 'USB-C Hub', price: '$49.99', image: '🔌' },
    { id: 6, name: 'Wireless Mouse', price: '$59.99', image: '🖱️' },
    { id: 7, name: 'Laptop Stand', price: '$39.99', image: '📱' },
    { id: 8, name: 'Phone Mount', price: '$19.99', image: '📲' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">My Wishlist</h1>
        <p className="text-muted-foreground">Save your favorite items for later</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {wishlistItems.map((item) => (
          <Card key={item.id} className="flex flex-col">
            <CardContent className="pt-6 flex-1">
              <div className="text-4xl mb-4">{item.image}</div>
              <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
              <p className="text-lg font-bold text-accent mb-4">{item.price}</p>
              <div className="flex gap-2">
                <Button variant="primary" size="sm" className="flex-1 gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="sm">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
