import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const FloatingVolume = () => {
  const count = 60;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 120;
      pos[i * 3 + 1] = Math.random() * 50 - 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.15) * 3;
      ref.current.rotation.y += 0.0005;
      ref.current.rotation.x += 0.0002;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial 
        color="#ffffff" 
        size={0.12} 
        transparent 
        opacity={0.2} 
        blending={THREE.AdditiveBlending} 
        sizeAttenuation 
      />
    </points>
  );
};

const ParticleLandscape = () => {
  const { viewport } = useThree();
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);
  
  const { positions, uvs, noiseParams } = useMemo(() => {
    const countX = 180; 
    const countY = 100;  
    const total = countX * countY;
    
    const positions = new Float32Array(total * 3);
    const uvs = new Float32Array(total * 2);
    const noiseParams = new Float32Array(total * 2); 
    
    const width = 160; 
    const height = 130;
    
    let i = 0;
    for(let y = 0; y < countY; y++) {
      for(let x = 0; x < countX; x++) {
        const u = x / (countX - 1);
        const v = y / (countY - 1);
        
        positions[i * 3] = (u - 0.5) * width;     
        positions[i * 3 + 1] = (v - 0.5) * height; 
        positions[i * 3 + 2] = 0;          
        
        uvs[i * 2] = u;
        uvs[i * 2 + 1] = v;
        noiseParams[i * 2] = Math.random();
        noiseParams[i * 2 + 1] = Math.random();
        i++;
      }
    }
    return { positions, uvs, noiseParams };
  }, []);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uScroll: { value: 0 }
  }), []);

  useFrame((state) => {
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      shaderRef.current.uniforms.uScroll.value = window.scrollY * 0.001;
      
      shaderRef.current.uniforms.uMouse.value.x = THREE.MathUtils.lerp(
        shaderRef.current.uniforms.uMouse.value.x, 
        state.pointer.x * (viewport.width / 2), 
        0.05
      );
      shaderRef.current.uniforms.uMouse.value.y = THREE.MathUtils.lerp(
        shaderRef.current.uniforms.uMouse.value.y, 
        state.pointer.y * (viewport.height / 2), 
        0.05
      );
    }
  });

  const vertexShader = `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uScroll;
    attribute vec2 noiseParams;
    varying float vAlpha;
    varying float vHeight;

    void main() {
      vec3 pos = position;
      
      // Multi-Octave Noise
      float octave1 = sin(pos.x * 0.04 + uTime * 0.5) * cos(pos.y * 0.06 + uTime * 0.4) * 4.5;
      float octave2 = sin(pos.x * 0.12 - uTime * 0.7) * cos(pos.y * 0.1 + uTime * 0.6) * 1.8;
      pos.z += octave1 + octave2;

      // Interaction
      float dist = distance(pos.xy, uMouse);
      float mInfluence = smoothstep(32.0, 0.0, dist);
      pos.z += mInfluence * 20.0;

      // Parallax
      pos.y -= uScroll * 20.0;

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_Position = projectionMatrix * mvPosition;

      // Tilt Shift Point Sizing
      float sizeBase = 4.0;
      float focalDepth = abs(mvPosition.z + 55.0); 
      float blur = smoothstep(0.0, 45.0, focalDepth);
      
      gl_PointSize = sizeBase * (110.0 / -mvPosition.z) * (1.0 + mInfluence * 1.8);
      
      // Fading
      float edgeFade = (1.0 - smoothstep(50.0, 78.0, abs(pos.x))) * (1.0 - smoothstep(40.0, 65.0, abs(pos.y)));
      float heightGlow = smoothstep(-5.0, 18.0, pos.z) * 0.4;
      
      vAlpha = (0.07 + mInfluence * 0.75 + heightGlow) * edgeFade * (1.0 - blur * 0.5);
      vHeight = pos.z;
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    varying float vAlpha;
    varying float vHeight;
    
    void main() {
      float r = length(gl_PointCoord - vec2(0.5));
      if (r > 0.5) discard;
      
      // Subtle pulse effect
      float pulse = sin(vHeight * 1.5 - uTime * 3.5) * 0.1 + 0.9;
      
      float glow = exp(-r * 4.0);
      float core = exp(-r * 16.0);
      
      gl_FragColor = vec4(1.0, 1.0, 1.0, vAlpha * (glow * pulse + core));
    }
  `;

  return (
    <group ref={groupRef} rotation={[-Math.PI / 2.15, 0, 0]} position={[0, -6, -35]}>
      {/* Distant Layer */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#ffffff" size={0.06} transparent opacity={0.06} />
      </points>

      {/* Primary Landscape */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-uv" count={uvs.length / 2} array={uvs} itemSize={2} />
          <bufferAttribute attach="attributes-noiseParams" count={noiseParams.length / 2} array={noiseParams} itemSize={2} />
        </bufferGeometry>
        <shaderMaterial
          ref={shaderRef}
          transparent={true}
          depthWrite={false}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          blending={THREE.AdditiveBlending}
        />
      </points>
      
      <FloatingVolume />
    </group>
  );
};

const Background3D: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#020202]">
      <Canvas
        camera={{ position: [0, 25, 65], fov: 28 }}
        gl={{ 
          antialias: true, 
          alpha: false, 
          powerPreference: "high-performance",
          depth: true
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#020202']} />
        <ParticleLandscape />
        <fog attach="fog" args={['#020202', 45, 130]} />
      </Canvas>
    </div>
  );
};

export default Background3D;