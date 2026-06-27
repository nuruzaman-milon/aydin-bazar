import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { ShoppingCart } from 'lucide-react'

export default function EmptyStatePage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h1 className="text-2xl font-bold text-foreground mb-2">No Items Found</h1>
        <p className="text-muted-foreground mb-8">
          You don&apos;t have any items yet. Start shopping to add items to your cart or wishlist.
        </p>
        <Link href="/products">
          <Button variant="primary">Continue Shopping</Button>
        </Link>
      </div>
    </div>
  )
}
