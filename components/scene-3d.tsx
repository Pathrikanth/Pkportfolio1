"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
function Core(){const mesh=useRef<THREE.Mesh>(null);useFrame((s,d)=>{if(mesh.current){mesh.current.rotation.y+=d*.22;mesh.current.rotation.x=Math.sin(s.clock.elapsedTime*.25)*.12;}});return <Float speed={1.4} rotationIntensity={.35} floatIntensity={.7}><Sphere ref={mesh} args={[1.35,96,96]}><MeshDistortMaterial color="#8b5cf6" roughness={.18} metalness={.72} distort={.38} speed={1.8}/></Sphere></Float>}
export function Scene3D(){return <div className="scene3d"><Canvas camera={{position:[0,0,4.4],fov:42}}><ambientLight intensity={1.1}/><pointLight position={[3,3,4]} intensity={35} color="#a78bfa"/><pointLight position={[-4,-2,1]} intensity={18} color="#22d3ee"/><Stars radius={12} depth={5} count={420} factor={2} saturation={.5} fade speed={.5}/><Core/></Canvas></div>}
