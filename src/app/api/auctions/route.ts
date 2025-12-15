import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Obtener subastas activas
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const status = searchParams.get('status') || 'ACTIVE'

    const skip = (page - 1) * limit

    const where = {
      status: status.toUpperCase(),
      endDate: {
        gte: new Date()
      }
    }

    const [auctions, total] = await Promise.all([
      db.auction.findMany({
        where,
        include: {
          product: {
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
              }
            }
          },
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
            take: 1
          },
          _count: {
            select: {
              bids: true
            }
          }
        },
        orderBy: { endDate: 'asc' },
        skip,
        take: limit
      }),
      db.auction.count({ where })
    ])

    return NextResponse.json({
      success: true,
      data: auctions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error al obtener subastas:', error)
    return NextResponse.json(
      { success: false, error: 'Error al obtener subastas' },
      { status: 500 }
    )
  }
}

// POST - Crear una nueva subasta
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      productId,
      startingPrice,
      reservePrice,
      endDate,
      description
    } = body

    // Validación básica
    if (!productId || !startingPrice || !endDate) {
      return NextResponse.json(
        { success: false, error: 'Faltan campos requeridos' },
        { status: 400 }
      )
    }

    // Verificar que el producto existe y no tiene subasta activa
    const existingProduct = await db.product.findUnique({
      where: { id: productId },
      include: {
        auction: true
      }
    })

    if (!existingProduct) {
      return NextResponse.json(
        { success: false, error: 'Producto no encontrado' },
        { status: 404 }
      )
    }

    if (existingProduct.auction) {
      return NextResponse.json(
        { success: false, error: 'El producto ya tiene una subasta activa' },
        { status: 400 }
      )
    }

    // Crear subasta
    const auction = await db.auction.create({
      data: {
        productId,
        startingPrice: parseFloat(startingPrice),
        currentPrice: parseFloat(startingPrice),
        reservePrice: reservePrice ? parseFloat(reservePrice) : null,
        endDate: new Date(endDate),
        status: 'ACTIVE'
      },
      include: {
        product: {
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
            }
          }
        }
      }
    })

    // Marcar el producto como subasta
    await db.product.update({
      where: { id: productId },
      data: {
        isAuction: true
      }
    })

    return NextResponse.json({
      success: true,
      data: auction
    })

  } catch (error) {
    console.error('Error al crear subasta:', error)
    return NextResponse.json(
      { success: false, error: 'Error al crear subasta' },
      { status: 500 }
    )
  }
}