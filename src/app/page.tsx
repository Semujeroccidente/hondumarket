'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ProductCard } from '@/components/products/product-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Star, TrendingUp, Shield, Truck, HeadphonesIcon } from 'lucide-react'
import Link from 'next/link'

// Datos de ejemplo para productos
const featuredProducts = [
  {
    id: '1',
    title: 'iPhone 13 Pro Max 256GB - Excelente Estado',
    price: 18500,
    originalPrice: 22000,
    image: 'https://images.unsplash.com/photo-1632661674596-9b0d2c4b6d9b?w=400&h=300&fit=crop',
    condition: 'usado' as const,
    seller: 'TechStore HN',
    rating: 4.8,
    reviews: 124,
    views: 342,
    location: 'Tegucigalpa'
  },
  {
    id: '2',
    title: 'MacBook Air M1 2020 - 8GB RAM 256GB SSD',
    price: 22000,
    originalPrice: 25000,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
    condition: 'reacondicionado' as const,
    seller: 'MacCenter',
    rating: 4.9,
    reviews: 89,
    views: 256,
    location: 'San Pedro Sula'
  },
  {
    id: '3',
    title: 'Sony PlayStation 5 + 2 Mandos + Juego',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop',
    condition: 'nuevo' as const,
    seller: 'GameZone',
    rating: 4.7,
    reviews: 203,
    views: 521,
    location: 'Tegucigalpa'
  },
  {
    id: '4',
    title: 'Samsung Galaxy Watch 5 Pro - Negro',
    price: 6500,
    originalPrice: 8000,
    image: 'https://images.unsplash.com/photo-1579586337164-f22453eb1c2d?w=400&h=300&fit=crop',
    condition: 'nuevo' as const,
    seller: 'SmartWatch HN',
    rating: 4.6,
    reviews: 67,
    views: 189,
    location: 'La Ceiba'
  }
]

const auctionProducts = [
  {
    id: '5',
    title: 'Colección de Comics Marvel Raros - 1960-1980',
    price: 5000,
    currentBid: 3500,
    image: 'https://images.unsplash.com/photo-1611974609858-23c85d6425b4?w=400&h=300&fit=crop',
    condition: 'usado' as const,
    seller: 'VintageComics',
    rating: 4.9,
    reviews: 45,
    isAuction: true as const,
    auctionEnd: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 días
    location: 'Tegucigalpa'
  },
  {
    id: '6',
    title: 'Guitarra Acústica Fender CD-60S',
    price: 8000,
    currentBid: 5200,
    image: 'https://images.unsplash.com/photo-1520523839897-b11901861e2e?w=400&h=300&fit=crop',
    condition: 'usado' as const,
    seller: 'MusicPro',
    rating: 4.8,
    reviews: 78,
    isAuction: true as const,
    auctionEnd: new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 horas
    location: 'San Pedro Sula'
  }
]

const categories = [
  { name: 'Electrónica', icon: '📱', count: 1234 },
  { name: 'Vehículos', icon: '🚗', count: 567 },
  { name: 'Inmobiliaria', icon: '🏠', count: 234 },
  { name: 'Moda', icon: '👕', count: 890 },
  { name: 'Hogar', icon: '🏡', count: 456 },
  { name: 'Deportes', icon: '⚽', count: 345 }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                El Marketplace Más Grande de Honduras
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100">
                Compra, vende y participa en subastas de forma segura. 
                Miles de productos esperándote.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Comprar Ahora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  Vender Productos
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Compras Seguras</h3>
                <p className="text-gray-600 text-sm">Protección en todas tus transacciones</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Envío Rápido</h3>
                <p className="text-gray-600 text-sm">Recibe tus productos en todo Honduras</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Mejores Precios</h3>
                <p className="text-gray-600 text-sm">Encuentra las mejores ofertas</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HeadphonesIcon className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="font-semibold mb-2">Soporte 24/7</h3>
                <p className="text-gray-600 text-sm">Ayuda cuando la necesites</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categorías */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Explora por Categorías</h2>
              <p className="text-gray-600">Encuentra lo que buscas en nuestras categorías principales</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link key={category.name} href={`/categorias/${category.name.toLowerCase()}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-3">{category.icon}</div>
                      <h3 className="font-medium mb-1">{category.name}</h3>
                      <p className="text-sm text-gray-500">{category.count} productos</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Productos Destacados */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-bold mb-2">Productos Destacados</h2>
                <p className="text-gray-600">Los productos más populares del momento</p>
              </div>
              <Link href="/productos">
                <Button variant="outline">
                  Ver Todos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        {/* Subastas Activas */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-bold mb-2">Subastas Activas</h2>
                <p className="text-gray-600">Participa en nuestras subastas y obtén increíbles ofertas</p>
              </div>
              <Link href="/subastas">
                <Button variant="outline">
                  Ver Todas
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {auctionProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-green-800 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              ¿Quieres Vender tus Productos?
            </h2>
            <p className="text-xl mb-8 text-green-100">
              Únete a miles de vendedores que ya confían en Hondumarket
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                Comenzar a Vender
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                Ver Guía para Vendedores
              </Button>
            </div>
          </div>
        </section>

        {/* Estadísticas */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">50K+</div>
                <div className="text-gray-600">Productos Activos</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">25K+</div>
                <div className="text-gray-600">Vendedores</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">100K+</div>
                <div className="text-gray-600">Compradores</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">4.8★</div>
                <div className="text-gray-600">Rating Promedio</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}