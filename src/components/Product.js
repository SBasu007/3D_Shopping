'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Cylinder, Sphere, Html } from '@react-three/drei'
import * as THREE from 'three'
import useCartStore from '../store/cartStore'

function Product({ position, type = 'box', color = '#ff6b6b', name = 'Product', price = '$10', description = 'A great product', id }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  
  const { addItem } = useCartStore()

  // Subtle floating animation - much smaller movement
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5) * 0.005
    }
  })

  // Enhanced product geometry with better proportions for shelf placement
  const renderGeometry = () => {
    switch (type) {
      case 'bottle':
        return (
          <group>
            <Cylinder args={[0.04, 0.045, 0.25, 12]} position={[0, 0.125, 0]}>
              <meshStandardMaterial 
                color={color} 
                roughness={0.2} 
                metalness={0.1}
                transparent
                opacity={0.9}
              />
            </Cylinder>
            {/* Bottle cap */}
            <Cylinder args={[0.035, 0.035, 0.03, 12]} position={[0, 0.265, 0]}>
              <meshStandardMaterial 
                color="#333333" 
                roughness={0.4} 
                metalness={0.8}
              />
            </Cylinder>
            {/* Label */}
            <Cylinder args={[0.041, 0.041, 0.08, 12]} position={[0, 0.1, 0]}>
              <meshStandardMaterial 
                color="#ffffff" 
                roughness={0.8}
              />
            </Cylinder>
          </group>
        )
      case 'box':
        return (
          <Box args={[0.12, 0.18, 0.08]} position={[0, 0.09, 0]}>
            <meshStandardMaterial 
              color={color} 
              roughness={0.6}
              metalness={0.05}
            />
          </Box>
        )
      case 'sphere':
        return (
          <Sphere args={[0.08, 16, 16]} position={[0, 0.08, 0]}>
            <meshStandardMaterial 
              color={color} 
              roughness={0.3}
              metalness={0.1}
            />
          </Sphere>
        )
      default:
        return (
          <Box args={[0.12, 0.18, 0.08]} position={[0, 0.09, 0]}>
            <meshStandardMaterial 
              color={color} 
              roughness={0.6}
              metalness={0.05}
            />
          </Box>
        )
    }
  }

  const handleAddToCart = (e) => {
    e.stopPropagation()
    addItem({ id, name, price, description, type, color })
    setClicked(false)
  }

  return (
    <group position={position}>
      {/* Shadow/base to make it look grounded */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.001, 0]}
      >
        <circleGeometry args={[0.08, 16]} />
        <meshBasicMaterial 
          color="#000000" 
          transparent 
          opacity={0.2}
        />
      </mesh>

      {/* Main product mesh */}
      <mesh
        ref={meshRef}
        scale={hovered ? 1.05 : 1}
        onClick={(e) => {
          e.stopPropagation()
          setClicked(!clicked)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
      >
        {renderGeometry()}
      </mesh>

      {/* Enhanced Product Information Modal */}
      {clicked && (
        <Html position={[0, 0.4, 0]} center>
          <div className="bg-gradient-to-br from-white via-gray-50 to-gray-100 backdrop-blur-xl border border-white/50 shadow-2xl rounded-2xl p-6 max-w-sm transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
            {/* Decorative gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 rounded-2xl"></div>
            
            {/* Close button */}
            <button 
              onClick={(e) => {
                e.stopPropagation()
                setClicked(false)
              }}
              className="absolute top-3 right-3 w-8 h-8 bg-red-500/10 hover:bg-red-500/20 text-red-600 hover:text-red-700 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-200 z-10"
            >
              ×
            </button>
            
            {/* Product badge */}
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl shadow-lg"
                style={{ backgroundColor: color }}
              >
                {type === 'bottle' && '🍼'}
                {type === 'box' && '📦'}
                {type === 'sphere' && '⚽'}
              </div>
              <div>
                <span className="inline-block bg-blue-500/10 text-blue-700 px-3 py-1 rounded-full text-xs font-medium mb-1">
                  Premium Quality
                </span>
              </div>
            </div>
            
            {/* Product details */}
            <div className="relative z-10">
              <h3 className="font-bold text-xl text-gray-800 mb-2 leading-tight">{name}</h3>
              
              <div className="flex items-center gap-2 mb-3">
                <span className="text-3xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  {price}
                </span>
                <div className="flex text-yellow-400">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{description}</p>
              
              {/* Features */}
              <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                <div className="bg-green-50 text-green-700 px-2 py-1 rounded-lg text-center">
                  ✓ Free Shipping
                </div>
                <div className="bg-blue-50 text-blue-700 px-2 py-1 rounded-lg text-center">
                  ✓ 30-day Return
                </div>
                <div className="bg-purple-50 text-purple-700 px-2 py-1 rounded-lg text-center">
                  ✓ Warranty
                </div>
                <div className="bg-orange-50 text-orange-700 px-2 py-1 rounded-lg text-center">
                  ✓ 24/7 Support
                </div>
              </div>
              
              {/* Action buttons */}
              <div className="flex gap-2">
                <button 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 rounded-xl text-sm font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-blue-500/25 flex items-center justify-center gap-2"
                  onClick={handleAddToCart}
                >
                  🛒 Add to Cart
                </button>
                <button 
                  className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-medium transition-all duration-200"
                  onClick={(e) => {
                    e.stopPropagation()
                    setClicked(false)
                  }}
                >
                  Later
                </button>
              </div>
            </div>
          </div>
        </Html>
      )}

      {/* Enhanced Hover Label */}
      {hovered && !clicked && (
        <Html position={[0, 0.25, 0]} center>
          <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white px-4 py-2 rounded-xl text-sm whitespace-nowrap shadow-2xl border border-gray-700 backdrop-blur-sm">
            <div className="font-semibold">{name}</div>
            <div className="text-green-400 font-bold">{price}</div>
            <div className="text-xs opacity-75 mt-1">👆 Click for details</div>
          </div>
        </Html>
      )}
    </group>
  )
}

export default Product
