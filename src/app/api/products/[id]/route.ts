import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Obtener un producto específico
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Obtener producto con todas sus relaciones
    const product = await db.product.findUnique({
      where: { id },
      include: {
        seller: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            rating: true,
            totalSales: true,
            avatar: true,
            bio: true,
            createdAt: true
          }
        },
        images: {
          orderBy: { position: 'asc' }
        },
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true
              }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 10
        },
        auction: {
          include: {
            bids: {
              include: {
                user: {
                  select: {
                    id: true,
                    name: true,
                    avatar: true
                  }
                }
              },
              orderBy: { bidTime: 'desc' },
              take: 10
            }
          }
        },
        _count: {
          select: {
            reviews: true,
            favorites: true
          }
        }
      }
    })

    if (!product) {
      return NextResponse.json(
        { success: false, error: 'Producto no encontrado' },
        { status: 404 }
      )
    }

    // Incrementar contador de vistas
    await db.product.update({
      where: { id },
      data: {
        views: {
          increment: 1
        }
      }
    })

    // Calcular rating promedio
    const allReviews = await db.review.findMany({
      where: { productId: id },
      select: { rating: true }
    })

    const avgRating = allReviews.length > 0
      ? allReviews.reduce((sum, review) => sum + review.rating, 0) / allReviews.length
      : 0

    // Agrupar reviews por rating
    const ratingDistribution = [1, 2, 3, 4, 5].map(rating => ({
      rating,
      count: allReviews.filter(review => review.rating === rating).length
    }))

    const responseProduct = {
      ...product,
      avgRating: Math.round(avgRating * 10) / 10,
      totalReviews: allReviews.length,
      ratingDistribution
    }

    return NextResponse.json({
      success: true,
      data: responseProduct
    })

  } catch (error) {
    console.error('Error al obtener producto:', error)
    return NextResponse.json(
      { success: false, error: 'Error al obtener producto' },
      { status: 500 }
    )
  }
}

// PUT - Actualizar un producto
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()

    // Verificar que el producto existe
    const existingProduct = await db.product.findUnique({
      where: { id }
    })

    if (!existingProduct) {
      return NextResponse.json(
        { success: false, error: 'Producto no encontrado' },
        { status: 404 }
      )
    }

    // Por ahora, permitiremos actualización sin verificar autenticación
    // En producción, verificaríamos que el usuario es el vendedor del producto

    const updatedProduct = await db.product.update({
      where: { id },
      data: {
        title: body.title,
        description: body.description,
        price: body.price ? parseFloat(body.price) : undefined,
        originalPrice: body.originalPrice ? parseFloat(body.originalPrice) : null,
        category: body.category,
        condition: body.condition?.toUpperCase(),
        tags: body.tags ? body.tags.join(',') : null,
        stock: body.stock ? parseInt(body.stock) : undefined,
        status: body.status?.toUpperCase()
      },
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
          orderBy: { position: 'asc' }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: updatedProduct
    })

  } catch (error) {
    console.error('Error al actualizar producto:', error)
    return NextResponse.json(
      { success: false, error: 'Error al actualizar producto' },
      { status: 500 }
    )
  }
}

// DELETE - Eliminar un producto
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Verificar que el producto existe
    const existingProduct = await db.product.findUnique({
      where: { id }
    })

    if (!existingProduct) {
      return NextResponse.json(
        { success: false, error: 'Producto no encontrado' },
        { status: 404 }
      )
    }

    // Por ahora, permitiremos eliminación sin verificar autenticación
    // En producción, verificaríamos que el usuario es el vendedor del producto o un admin

    // Eliminar producto (las imágenes relacionadas se eliminarán en cascada)
    await db.product.delete({
      where: { id }
    })

    return NextResponse.json({
      success: true,
      message: 'Producto eliminado correctamente'
    })

  } catch (error) {
    console.error('Error al eliminar producto:', error)
    return NextResponse.json(
      { success: false, error: 'Error al eliminar producto' },
      { status: 500 }
    )
  }
}