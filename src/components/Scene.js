'use client'

import { Canvas } from '@react-three/fiber'
import { Box, Plane, OrbitControls, Environment, Sparkles } from '@react-three/drei'
import { FirstPersonControls } from './Player'
import Product from './Product'
import { products } from '../data/products'

function Room() {
    return (
        <>
            {/* Expanded Floor */}
            <Plane
                args={[12, 12]}
                rotation={[-Math.PI / 2, 0, 0]}
                position={[0, 0, 0]}
            >
                <meshStandardMaterial
                    color="#6B4423"
                    roughness={0.3}
                    metalness={0.1}
                />
            </Plane>

            {/* Ceiling */}
            <Plane
                args={[12, 12]}
                rotation={[Math.PI / 2, 0, 0]}
                position={[0, 5, 0]}
            >
                <meshStandardMaterial
                    color="#F8F8FF"
                    roughness={0.8}
                />
            </Plane>

            {/* Back Wall */}
            <Plane
                args={[12, 5]}
                position={[0, 2.5, -6]}
            >
                <meshStandardMaterial
                    color="#F5F5DC"
                    roughness={0.7}
                />
            </Plane>

            {/* Left Wall */}
            <Plane
                args={[12, 5]}
                rotation={[0, Math.PI / 2, 0]}
                position={[-6, 2.5, 0]}
            >
                <meshStandardMaterial
                    color="#F5F5DC"
                    roughness={0.7}
                />
            </Plane>

            {/* Right Wall */}
            <Plane
                args={[12, 5]}
                rotation={[0, -Math.PI / 2, 0]}
                position={[6, 2.5, 0]}
            >
                <meshStandardMaterial
                    color="#F5F5DC"
                    roughness={0.7}
                />
            </Plane>

            {/* Enhanced Left Shelf with better design */}
            <group position={[-3, 0, -5.5]}>
                {/* Base */}
                <Box args={[2.2, 0.15, 0.6]} position={[0, 0.075, 0]}>
                    <meshStandardMaterial color="#8B4513" roughness={0.4} metalness={0.1} />
                </Box>
                {/* Back Panel */}
                <Box args={[2.2, 3.2, 0.1]} position={[0, 1.6, -0.25]}>
                    <meshStandardMaterial color="#A0522D" roughness={0.6} />
                </Box>
                {/* Left Side */}
                <Box args={[0.1, 3.2, 0.6]} position={[-1.05, 1.6, 0]}>
                    <meshStandardMaterial color="#A0522D" roughness={0.6} />
                </Box>
                {/* Right Side */}
                <Box args={[0.1, 3.2, 0.6]} position={[1.05, 1.6, 0]}>
                    <meshStandardMaterial color="#A0522D" roughness={0.6} />
                </Box>
                {/* Middle Shelf */}
                <Box args={[2.2, 0.1, 0.6]} position={[0, 1.6, 0]}>
                    <meshStandardMaterial color="#8B4513" roughness={0.4} />
                </Box>
                {/* Top Shelf */}
                <Box args={[2.2, 0.1, 0.6]} position={[0, 3.1, 0]}>
                    <meshStandardMaterial color="#8B4513" roughness={0.4} />
                </Box>
            </group>

            {/* Enhanced Right Shelf */}
            <group position={[3, 0, -5.5]}>
                {/* Base */}
                <Box args={[2.2, 0.15, 0.6]} position={[0, 0.075, 0]}>
                    <meshStandardMaterial color="#8B4513" roughness={0.4} metalness={0.1} />
                </Box>
                {/* Back Panel */}
                <Box args={[2.2, 3.2, 0.1]} position={[0, 1.6, -0.25]}>
                    <meshStandardMaterial color="#A0522D" roughness={0.6} />
                </Box>
                {/* Left Side */}
                <Box args={[0.1, 3.2, 0.6]} position={[-1.05, 1.6, 0]}>
                    <meshStandardMaterial color="#A0522D" roughness={0.6} />
                </Box>
                {/* Right Side */}
                <Box args={[0.1, 3.2, 0.6]} position={[1.05, 1.6, 0]}>
                    <meshStandardMaterial color="#A0522D" roughness={0.6} />
                </Box>
                {/* Middle Shelf */}
                <Box args={[2.2, 0.1, 0.6]} position={[0, 1.6, 0]}>
                    <meshStandardMaterial color="#8B4513" roughness={0.4} />
                </Box>
                {/* Top Shelf */}
                <Box args={[2.2, 0.1, 0.6]} position={[0, 3.1, 0]}>
                    <meshStandardMaterial color="#8B4513" roughness={0.4} />
                </Box>
            </group>

            {/* Render All Products */}
            {products.map((product) => (
                <Product
                    key={product.id}
                    id={product.id}
                    position={product.position}
                    type={product.type}
                    color={product.color}
                    name={product.name}
                    price={product.price}
                    description={product.description}
                />
            ))}

            {/* Ambient particles for atmosphere */}
            <Sparkles
                count={50}
                scale={[10, 5, 10]}
                size={2}
                speed={0.3}
                color="#FFD700"
                opacity={0.6}
            />

            {/* Professional Lighting Setup */}
            <ambientLight intensity={0.4} color="#ffffff" />

            {/* Main ceiling lights */}
            <pointLight position={[-3, 4, -3]} intensity={0.8} color="#ffffff" castShadow />
            <pointLight position={[3, 4, -3]} intensity={0.8} color="#ffffff" castShadow />
            <pointLight position={[0, 4, 2]} intensity={0.6} color="#ffffff" />

            {/* Accent lighting */}
            <spotLight
                position={[0, 6, 0]}
                angle={0.4}
                penumbra={0.2}
                intensity={0.5}
                color="#FFF8DC"
                castShadow
            />

            {/* Warm shelf lighting */}
            <pointLight position={[-3, 2, -4]} intensity={0.4} color="#FFE4B5" />
            <pointLight position={[3, 2, -4]} intensity={0.4} color="#FFE4B5" />

            {/* Environment for reflections */}
            <Environment preset="apartment" />
        </>
    )
}

export default function Scene() {
    return (
        <div className="relative w-full h-screen overflow-hidden">
            <Canvas
                camera={{
                    position: [0, 1.8, 5],
                    fov: 70,
                    near: 0.1,
                    far: 100
                }}
                shadows
                gl={{
                    antialias: true,
                    alpha: false,
                    powerPreference: "high-performance"
                }}
                style={{
                    background: 'linear-gradient(180deg, #87CEEB 0%, #E0F6FF 100%)'
                }}
            >
                <Room />
                <FirstPersonControls />
                {/* Remove OrbitControls for pure first-person experience */}
            </Canvas>
        </div>
    )
}
