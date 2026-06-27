import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Star, Edit2, Trash2 } from 'lucide-react'

export default function ReviewsPage() {
  const reviews = [
    { id: 1, product: 'Premium Laptop', rating: 5, text: 'Excellent quality and fast delivery!', date: '2024-06-20' },
    { id: 2, product: 'Wireless Headphones', rating: 4, text: 'Good sound quality, comfortable to wear', date: '2024-06-15' },
    { id: 3, product: 'USB-C Hub', rating: 5, text: 'Perfect for my setup, very reliable', date: '2024-06-10' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">My Reviews</h1>
        <p className="text-muted-foreground">Manage your product reviews and ratings</p>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-semibold text-foreground">{review.product}</p>
                  <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4 text-muted-foreground" />
                  </button>
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-foreground mb-3">{review.text}</p>
              <p className="text-xs text-muted-foreground">{review.date}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
