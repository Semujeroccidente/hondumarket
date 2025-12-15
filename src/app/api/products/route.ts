import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Obtener todos los productos
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const condition = searchParams.get('condition')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')

    const skip = (page - 1) * limit

    // Construir filtros
    const where: any = {
      status: 'ACTIVE'
    }

    if (category) {
      where.category = category
    }

    if (condition) {
      where.condition = condition.toUpperCase()
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { tags: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) where.price.gte = parseFloat(minPrice)
      if (maxPrice) where.price.lte = parseFloat(maxPrice)
    }

    // Construir ordenamiento
    const orderBy: any = {}
    orderBy[sortBy] = sortOrder

    // Obtener productos
    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        include: {
          seller: {
            select: {
              id: true,
              name: true,
              rating: true,
              avatar: true
            }
          },
          images: {
            orderBy: { position: 'asc' },
            take: 1
          },
          _count: {
            select: {
              reviews: true,
              favorites: true
            }
          }
        },
        orderBy,
        skip,
        take: limit
      }),
      db.product.count({ where })
    ])

    // Calcular rating promedio para cada producto
    const productsWithRating = await Promise.all(
      products.map(async (product) => {
        const reviews = await db.review.findMany({
          where: { productId: product.id },
          select: { rating: true }
        })

        const avgRating = reviews.length > 0
          ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
          : 0

        return {
          ...product,
          avgRating: Math.round(avgRating * 10) / 10,
          totalReviews: reviews.length
        }
      })
    )

    return NextResponse.json({
      success: true,
      data: productsWithRating,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error al obtener productos:', error)
    return NextResponse.json(
      { success: false, error: 'Error al obtener productos' },
      { status: 500 }
    )
  }
}

// POST - Crear un nuevo producto
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      price,
      originalPrice,
      category,
      condition,
      tags,
      stock,
      isAuction,
      images
    } = body

    // Validación básica
    if (!title || !description || !price || !category) {
      return NextResponse.json(
        { success: false, error: 'Faltan campos requeridos' },
        { status: 400 }
      )
    }

    // Por ahora, usaremos un usuario de ejemplo
    // En una implementación real, esto vendría del token de autenticación
    const sellerId = 'example-user-id'

    // Crear producto
    const product = await db.product.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        category,
        sellerId,
        condition: condition?.toUpperCase() || 'NEW',
        tags: tags ? tags.join(',') : null,
        stock: parseInt(stock) || 1,
        isAuction: isAuction || false,
        status: 'ACTIVE'
      },
      include: {
        seller: {
          select: {
            id: true,
            name: true,
            rating: true,
            avatar: true
          }
        }
      }
    })

    // Si hay imágenes, crearlas
    if (images && images.length > 0) {
      await Promise.all(
        images.map((image: any, index: number) =>
          db.productImage.create({
            data: {
              productId: product.id,
              url: image.url,
              alt: image.alt || title,
              position: index
            }
          })
        )
      )
    }

    return NextResponse.json({
      success: true,
      data: product
    })

  } catch (error) {
    console.error('Error al crear producto:', error)
    return NextResponse.json(
      { success: false, error: 'Error al crear producto' },
      { status: 500 }
    )
  }
}