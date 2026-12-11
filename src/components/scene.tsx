"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, TorusKnot } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
function Orb(){const ref=useRef<THREE.Mesh>(null);useFrame((state,delta)=>{if(ref.current){ref.current.rotation.y+=delta*.13;ref.current.rotation.x=Math.sin(state.clock.elapsedTime*.18)*.12;}});return <Float speed={1.25} rotationIntensity={.22} floatIntensity={.32}><TorusKnot ref={ref} args={[1.62,.42,180,24,2,5]} scale={1.15}><MeshDistortMaterial color="#58a6ff" roughness={.19} metalness={.75} distort={.24} speed={1.4} wireframe/></TorusKnot></Float>}
export default function Scene(){return <div className="absolute inset-0 z-0"><Canvas camera={{position:[0,0,6],fov:42}} dpr={[1,1.6]} gl={{alpha:true,antialias:true}}><ambientLight intensity={1.1}/><pointLight position={[3,3,4]} intensity={12} color="#72b7ff"/><pointLight position={[-4,-1,2]} intensity={8} color="#2868ff"/><Orb/><Sparkles count={85} scale={5.7} size={1.5} speed={.2} opacity={.48} color="#b7d9ff"/></Canvas></div>}
