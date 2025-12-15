import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Obtener todas las categorías
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const includeCount = searchParams.get('includeCount') === 'true'

    if (includeCount) {
      // Obtener categorías con conteo de productos
      const categories = await db.category.findMany({
        include: {
          children: true,
          _count: {
            select: {
              products: true
            }
          }
        },
        orderBy: { name: 'asc' }
      })

      // También obtener categorías desde productos para las que no están en la tabla de categorías
      const productCategories = await db.product.groupBy({
        by: ['category'],
        where: {
          status: 'ACTIVE'
        },
        _count: {
          category: true
        }
      })

      // Combinar y formatear resultados
      const allCategories = categories.map(cat => ({
        id: cat.id,
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
        parentId: cat.parentId,
        children: cat.children,
        productCount: cat._count.products
      }))

      // Agregar categorías que solo existen en productos
      productCategories.forEach(item => {
        if (!allCategories.find(cat => cat.name === item.category)) {
          allCategories.push({
            id: item.category,
            name: item.category,
            description: '',
            icon: null,
            parentId: null,
            children: [],
            productCount: item._count.category
          })
        }
      })

      return NextResponse.json({
        success: true,
        data: allCategories.sort((a, b) => b.productCount - a.productCount)
      })
    } else {
      const categories = await db.category.findMany({
        include: {
          children: true
        },
        orderBy: { name: 'asc' }
      })

      return NextResponse.json({
        success: true,
        data: categories
      })
    }

  } catch (error) {
    console.error('Error al obtener categorías:', error)
    return NextResponse.json(
      { success: false, error: 'Error al obtener categorías' },
      { status: 500 }
    )
  }
}

// POST - Crear una nueva categoría
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, icon, parentId } = body

    // Validación básica
    if (!name) {
      return NextResponse.json(
        { success: false, error: 'El nombre es requerido' },
        { status: 400 }
      )
    }

    // Verificar que la categoría no existe
    const existingCategory = await db.category.findUnique({
      where: { name }
    })

    if (existingCategory) {
      return NextResponse.json(
        { success: false, error: 'La categoría ya existe' },
        { status: 400 }
      )
    }

    const category = await db.category.create({
      data: {
        name,
        description,
        icon,
        parentId
      }
    })

    return NextResponse.json({
      success: true,
      data: category
    })

  } catch (error) {
    console.error('Error al crear categoría:', error)
    return NextResponse.json(
      { success: false, error: 'Error al crear categoría' },
      { status: 500 }
    )
  }
}