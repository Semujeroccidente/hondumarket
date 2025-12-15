'use client'

import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Store } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Store className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">Hondumarket</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              El marketplace más grande de Honduras. Compra, vende y participa en subastas de forma segura.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="font-semibold mb-4">Comprar</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/productos" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Todos los productos
                </Link>
              </li>
              <li>
                <Link href="/categorias" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Categorías
                </Link>
              </li>
              <li>
                <Link href="/subastas" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Subastas activas
                </Link>
              </li>
              <li>
                <Link href="/ofertas" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Ofertas del día
                </Link>
              </li>
            </ul>
          </div>

          {/* Vender */}
          <div>
            <h3 className="font-semibold mb-4">Vender</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/vender" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Publicar producto
                </Link>
              </li>
              <li>
                <Link href="/vender/guia" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Guía para vendedores
                </Link>
              </li>
              <li>
                <Link href="/subastas/crear" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Crear subasta
                </Link>
              </li>
              <li>
                <Link href="/vendedores" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Tiendas destacadas
                </Link>
              </li>
            </ul>
          </div>

          {/* Ayuda y contacto */}
          <div>
            <h3 className="font-semibold mb-4">Ayuda</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/ayuda" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Centro de ayuda
                </Link>
              </li>
              <li>
                <Link href="/seguridad" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Seguridad y protección
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Términos y condiciones
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Política de privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contacto */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 mb-4 md:mb-0">
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <Mail className="h-4 w-4" />
                <span>contacto@hondumarket.hn</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <Phone className="h-4 w-4" />
                <span>+504 1234-5678</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <MapPin className="h-4 w-4" />
                <span>Tegucigalpa, Honduras</span>
              </div>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 Hondumarket. Todos los derechos reservados.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}