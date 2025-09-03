import Scene from '../components/Scene'
import Cart from '../components/Cart'
import CartButton from '../components/CartButton'

export default function Home() {
  return (
    <main className="relative w-full h-screen bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden">
      {/* Modern Floating Instructions Panel */}
      <div className="absolute top-6 left-6 z-20 bg-white/90 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-6 max-w-80 transform hover:scale-105 transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xl">🛒</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Virtual Store</h1>
            <p className="text-sm text-gray-500">Interactive Shopping Experience</p>
          </div>
        </div>
        
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 text-xs font-bold">⌨️</span>
            </div>
            <div>
              <p className="font-medium text-gray-700">Movement</p>
              <p className="text-gray-500">WASD or Arrow keys</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-xs font-bold">🖱️</span>
            </div>
            <div>
              <p className="font-medium text-gray-700">Camera</p>
              <p className="text-gray-500">Drag to rotate, scroll to zoom</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 text-xs font-bold">📦</span>
            </div>
            <div>
              <p className="font-medium text-gray-700">Shopping</p>
              <p className="text-gray-500">Hover & click products</p>
            </div>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Built with Three.js & Next.js</span>
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Live</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Cart Button */}
      <div className="absolute top-6 right-6 z-20">
        <CartButton />
      </div>
      
      {/* Performance Stats (Optional) */}
      <div className="absolute bottom-6 right-6 z-20 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-xs font-mono">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>WebGL Rendering Active</span>
        </div>
      </div>
      
      {/* Fullscreen 3D Scene */}
      <Scene />
      
      {/* Cart Modal */}
      <Cart />
      
      {/* Loading Overlay (you can enhance this) */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center z-10 pointer-events-none opacity-0 transition-opacity duration-1000">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading Virtual Store...</p>
        </div>
      </div>
    </main>
  );
}
