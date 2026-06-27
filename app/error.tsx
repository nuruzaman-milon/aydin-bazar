'use client'

import { Button } from '@/components/ui/Button'
import { AlertCircle, Home } from 'lucide-react'
import Link from 'next/link'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-foreground mb-2">Something Went Wrong</h1>
        <p className="text-muted-foreground mb-2">
          An error occurred while processing your request.
        </p>
        {error.message && (
          <p className="text-xs text-red-500 mb-8 p-4 bg-red-50 rounded-lg">
            {error.message}
          </p>
        )}
        <div className="flex gap-4 justify-center flex-wrap">
          <Button variant="primary" onClick={reset}>
            Try Again
          </Button>
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <Home className="w-4 h-4" />
              Go Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
