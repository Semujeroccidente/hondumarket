'use client'

import { Heart, Eye, Star, Clock, Gavel } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import Link from 'next/link'

interface ProductCardProps {
  id: string
  title: string
  price: number
  originalPrice?: number
  image: string
  condition: 'nuevo' | 'usado' | 'reacondicionado'
  seller: string
  rating?: number
  reviews?: number
  views?: number
  isAuction?: boolean
  auctionEnd?: Date
  currentBid?: number
  location?: string
}

export function ProductCard({
  id,
  title,
  price,
  originalPrice,
  image,
  condition,
  seller,
  rating,
  reviews,
  views,
  isAuction,
  auctionEnd,
  currentBid,
  location
}: ProductCardProps) {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'nuevo':
        return 'bg-green-100 text-green-800'
      case 'usado':
        return 'bg-orange-100 text-orange-800'
      case 'reacondicionado':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTimeRemaining = (endDate: Date) => {
    const now = new Date()
    const end = new Date(endDate)
    const diff = end.getTime() - now.getTime()
    
    if (diff <= 0) return 'Finalizada'
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    
    if (days > 0) return `${days}d ${hours}h`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="relative">
        {/* Imagen del producto */}
        <Link href={`/producto/${id}`}>
          <div className="relative h-48 overflow-hidden bg-gray-100">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col space-y-1">
          {discount > 0 && (
            <Badge variant="destructive" className="text-xs">
              -{discount}%
            </Badge>
          )}
          <Badge className={`text-xs ${getConditionColor(condition)}`}>
            {condition}
          </Badge>
          {isAuction && (
            <Badge variant="secondary" className="text-xs">
              <Gavel className="h-3 w-3 mr-1" />
              Subasta
            </Badge>
          )}
        </div>

        {/* Acciones rápidas */}
        <div className="absolute top-2 right-2 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
            <Heart className="h-4 w-4" />
          </Button>
          {views && (
            <div className="bg-black/50 text-white text-xs px-2 py-1 rounded flex items-center">
              <Eye className="h-3 w-3 mr-1" />
              {views}
            </div>
          )}
        </div>
      </div>

      <CardContent className="p-4">
        {/* Título */}
        <Link href={`/producto/${id}`}>
          <h3 className="font-medium text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 mb-2">
            {title}
          </h3>
        </Link>

        {/* Vendedor y ubicación */}
        <div className="text-sm text-gray-600 mb-2">
          <span className="font-medium">{seller}</span>
          {location && <span className="ml-1">• {location}</span>}
        </div>

        {/* Rating */}
        {rating && (
          <div className="flex items-center space-x-1 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {rating.toFixed(1)}
              {reviews && <span className="ml-1">({reviews})</span>}
            </span>
          </div>
        )}

        {/* Precio o subasta */}
        <div className="mb-2">
          {isAuction ? (
            <div>
              <div className="text-sm text-gray-600">Puja actual:</div>
              <div className="text-xl font-bold text-green-600">
                L {currentBid?.toFixed(2)}
              </div>
              {auctionEnd && (
                <div className="flex items-center text-sm text-gray-600 mt-1">
                  <Clock className="h-3 w-3 mr-1" />
                  {getTimeRemaining(auctionEnd)}
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold text-gray-900">
                  L {price.toFixed(2)}
                </span>
                {originalPrice && originalPrice > price && (
                  <span className="text-sm text-gray-500 line-through">
                    L {originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button className="w-full">
          {isAuction ? 'Hacer Puja' : 'Agregar al Carrito'}
        </Button>
      </CardFooter>
    </Card>
  )
}