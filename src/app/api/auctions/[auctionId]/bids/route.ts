import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// POST - Hacer una puja
export async function POST(
  request: NextRequest,
  { params }: { params: { auctionId: string } }
) {
  try {
    const { auctionId } = params
    const { amount, userId } = await request.json()

    // Validación básica
    if (!amount || !userId) {
      return NextResponse.json(
        { success: false, error: 'Faltan campos requeridos' },
        { status: 400 }
      )
    }

    const bidAmount = parseFloat(amount)

    // Obtener la subasta con su producto y puja actual
    const auction = await db.auction.findUnique({
      where: { id: auctionId },
      include: {
        product: {
          select: {
            id: true,
            title: true,
            sellerId: true
          }
        },
        bids: {
          orderBy: { amount: 'desc' },
          take: 1
        }
      }
    })

    if (!auction) {
      return NextResponse.json(
        { success: false, error: 'Subasta no encontrada' },
        { status: 404 }
      )
    }

    if (auction.status !== 'ACTIVE') {
      return NextResponse.json(
        { success: false, error: 'La subasta no está activa' },
        { status: 400 }
      )
    }

    if (new Date() > auction.endDate) {
      return NextResponse.json(
        { success: false, error: 'La subasta ha finalizado' },
        { status: 400 }
      )
    }

    // Verificar que el usuario no es el vendedor
    if (userId === auction.product.sellerId) {
      return NextResponse.json(
        { success: false, error: 'No puedes pujar en tu propio producto' },
        { status: 400 }
      )
    }

    // Verificar que la puja es mayor que la puja actual
    if (bidAmount <= auction.currentPrice) {
      return NextResponse.json(
        { success: false, error: `La puja debe ser mayor que L ${auction.currentPrice.toFixed(2)}` },
        { status: 400 }
      )
    }

    // Verificar incremento mínimo (5% de la puja actual)
    const minIncrement = auction.currentPrice * 0.05
    if (bidAmount - auction.currentPrice < minIncrement) {
      return NextResponse.json(
        { success: false, error: `El incremento mínimo es de L ${minIncrement.toFixed(2)}` },
        { status: 400 }
      )
    }

    // Crear la puja
    const bid = await db.bid.create({
      data: {
        auctionId,
        userId,
        amount: bidAmount,
        bidTime: new Date()
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        }
      }
    })

    // Actualizar el precio actual de la subasta
    await db.auction.update({
      where: { id: auctionId },
      data: {
        currentPrice: bidAmount
      }
    })

    return NextResponse.json({
      success: true,
      data: bid,
      message: 'Puja realizada exitosamente'
    })

  } catch (error) {
    console.error('Error al hacer puja:', error)
    return NextResponse.json(
      { success: false, error: 'Error al hacer puja' },
      { status: 500 }
    )
  }
}

// GET - Obtener todas las pujas de una subasta
export async function GET(
  request: NextRequest,
  { params }: { params: { auctionId: string } }
) {
  try {
    const { auctionId } = params
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    const skip = (page - 1) * limit

    const [bids, total] = await Promise.all([
      db.bid.findMany({
        where: { auctionId },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true
            }
          }
        },
        orderBy: { amount: 'desc' },
        skip,
        take: limit
      }),
      db.bid.count({ where: { auctionId } })
    ])

    return NextResponse.json({
      success: true,
      data: bids,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error al obtener pujas:', error)
    return NextResponse.json(
      { success: false, error: 'Error al obtener pujas' },
      { status: 500 }
    )
  }
}