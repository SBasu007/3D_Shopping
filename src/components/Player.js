'use client'

import { useRef, useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function FirstPersonControls() {
  const { camera, gl } = useThree()
  const [isLocked, setIsLocked] = useState(false)
  
  const keys = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false
  })
  
  const velocity = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))
  const PI_2 = Math.PI / 2
  
  const moveSpeed = 8
  const mouseSensitivity = 0.002

  // Mouse movement for looking around
  useEffect(() => {
    const onMouseMove = (event) => {
      if (!isLocked) return

      const movementX = event.movementX || event.mozMovementX || event.webkitMovementX || 0
      const movementY = event.movementY || event.mozMovementY || event.webkitMovementY || 0

      euler.current.setFromQuaternion(camera.quaternion)
      euler.current.y -= movementX * mouseSensitivity
      euler.current.x -= movementY * mouseSensitivity
      
      // Limit vertical look (prevent camera flipping)
      euler.current.x = Math.max(-PI_2, Math.min(PI_2, euler.current.x))
      
      camera.quaternion.setFromEuler(euler.current)
    }

    const onPointerlockChange = () => {
      setIsLocked(document.pointerLockElement === gl.domElement)
    }

    const onPointerlockError = () => {
      console.error('Unable to use Pointer Lock API')
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('pointerlockchange', onPointerlockChange)
    document.addEventListener('pointerlockerror', onPointerlockError)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('pointerlockchange', onPointerlockChange)
      document.removeEventListener('pointerlockerror', onPointerlockError)
    }
  }, [camera, gl, isLocked])

  // Click to lock pointer
  useEffect(() => {
    const onClick = () => {
      if (!isLocked) {
        gl.domElement.requestPointerLock()
      }
    }

    gl.domElement.addEventListener('click', onClick)
    return () => gl.domElement.removeEventListener('click', onClick)
  }, [gl, isLocked])

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (event) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = true
          break
        case 'KeyS':
        case 'ArrowDown':
          keys.current.backward = true
          break
        case 'KeyA':
        case 'ArrowLeft':
          keys.current.left = true
          break
        case 'KeyD':
        case 'ArrowRight':
          keys.current.right = true
          break
      }
    }

    const onKeyUp = (event) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = false
          break
        case 'KeyS':
        case 'ArrowDown':
          keys.current.backward = false
          break
        case 'KeyA':
        case 'ArrowLeft':
          keys.current.left = false
          break
        case 'KeyD':
        case 'ArrowRight':
          keys.current.right = false
          break
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('keyup', onKeyUp)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  useFrame((state, delta) => {
    // Reset velocity
    velocity.current.set(0, 0, 0)

    // Calculate movement direction based on camera rotation
    direction.current.set(0, 0, 0)

    if (keys.current.forward) direction.current.z -= 1
    if (keys.current.backward) direction.current.z += 1
    if (keys.current.left) direction.current.x -= 1
    if (keys.current.right) direction.current.x += 1

    // Normalize diagonal movement
    if (direction.current.length() > 0) {
      direction.current.normalize()
    }

    // Apply camera rotation to movement direction
    direction.current.applyEuler(euler.current)
    direction.current.y = 0 // Keep movement horizontal
    direction.current.normalize()

    // Apply movement speed
    velocity.current.copy(direction.current).multiplyScalar(moveSpeed * delta)

    // Calculate new position
    const newPosition = camera.position.clone().add(velocity.current)

    // Enhanced collision detection with more reasonable boundaries
    const bounds = {
      minX: -5.5,  // Expanded boundaries
      maxX: 5.5,
      minZ: -5.5,
      maxZ: 5.5,
      minY: 0.5,   // Minimum height (floor level)
      maxY: 4.5    // Maximum height (ceiling level)
    }

    // Shelf collision detection (more precise)
    const leftShelfBounds = {
      minX: -4.1, maxX: -1.9,
      minZ: -6.0, maxZ: -4.9,
      minY: 0, maxY: 3.2
    }
    
    const rightShelfBounds = {
      minX: 1.9, maxX: 4.1,
      minZ: -6.0, maxZ: -4.9,
      minY: 0, maxY: 3.2
    }

    // Check if new position collides with shelves
    const collidesWithLeftShelf = (
      newPosition.x >= leftShelfBounds.minX && newPosition.x <= leftShelfBounds.maxX &&
      newPosition.z >= leftShelfBounds.minZ && newPosition.z <= leftShelfBounds.maxZ &&
      newPosition.y >= leftShelfBounds.minY && newPosition.y <= leftShelfBounds.maxY
    )

    const collidesWithRightShelf = (
      newPosition.x >= rightShelfBounds.minX && newPosition.x <= rightShelfBounds.maxX &&
      newPosition.z >= rightShelfBounds.minZ && newPosition.z <= rightShelfBounds.maxZ &&
      newPosition.y >= rightShelfBounds.minY && newPosition.y <= rightShelfBounds.maxY
    )

    // Apply movement with collision detection
    if (!collidesWithLeftShelf && !collidesWithRightShelf) {
      // Check room boundaries
      if (newPosition.x > bounds.minX && newPosition.x < bounds.maxX) {
        camera.position.x = newPosition.x
      }
      if (newPosition.z > bounds.minZ && newPosition.z < bounds.maxZ) {
        camera.position.z = newPosition.z
      }
    }

    // Keep camera at eye level
    camera.position.y = Math.max(bounds.minY, Math.min(bounds.maxY, camera.position.y))
  })

  return null
}

export { FirstPersonControls }
