import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Plus, Trash2, Edit2, CheckCircle } from 'lucide-react'

export default function AddressesPage() {
  const addresses = [
    {
      id: 1,
      type: 'Home',
      name: 'John Doe',
      address: '123 Main Street',
      city: 'New York, NY 10001',
      phone: '+1 (555) 123-4567',
      isDefault: true,
    },
    {
      id: 2,
      type: 'Office',
      name: 'John Doe',
      address: '456 Business Ave',
      city: 'New York, NY 10002',
      phone: '+1 (555) 123-4567',
      isDefault: false,
    },
    {
      id: 3,
      type: 'Other',
      name: 'Jane Doe',
      address: '789 Family Road',
      city: 'Boston, MA 02101',
      phone: '+1 (555) 987-6543',
      isDefault: false,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Addresses</h1>
          <p className="text-muted-foreground">Manage your delivery addresses</p>
        </div>
        <Button variant="primary" className="gap-2">
          <Plus className="w-4 h-4" />
          Add Address
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((address) => (
          <Card key={address.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-semibold text-foreground">{address.type}</p>
                  {address.isDefault && (
                    <div className="flex items-center gap-1 text-xs text-accent font-medium">
                      <CheckCircle className="w-3 h-3" />
                      Default
                    </div>
                  )}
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
              <p className="text-sm text-foreground mb-1">{address.name}</p>
              <p className="text-sm text-muted-foreground mb-1">{address.address}</p>
              <p className="text-sm text-muted-foreground mb-3">{address.city}</p>
              <p className="text-sm text-muted-foreground">{address.phone}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
