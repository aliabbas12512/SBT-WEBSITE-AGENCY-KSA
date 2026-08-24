"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Globe,
  PenTool,
  MapPin,
  Share2,
  Target,
  Users,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

const HeroScene = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

type Node = { label: string; icon: LucideIcon };

const NODES: Node[] = [
  { label: "Website", icon: Globe },
  { label: "Brand", icon: PenTool },
  { label: "Google", icon: MapPin },
  { label: "Social", icon: Share2 },
  { label: "Ads", icon: Target },
  { label: "Customers", icon: Users },
  { label: "Growth", icon: TrendingUp },
];

export default function HeroVisual() {
  const radius = 44;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      <div className="absolute inset-0 rounded-full bg-radial-fade opacity-90" />

      <div className="absolute inset-0">
        <HeroScene />
      </div>

      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
      >
        {NODES.map((node, i) => {
          const angle = (i / NODES.length) * 2 * Math.PI - Math.PI / 2;
          const x = 50 + radius * Math.cos(angle);
          const y = 50 + radius * Math.sin(angle);
          const Icon = node.icon;
          return (
            <motion.div
              key={node.label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
              animate={{ rotate: -360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="glass flex items-center gap-2 rounded-full px-3.5 py-2 shadow-card"
              >
                <Icon className="h-3.5 w-3.5 text-brand-300" />
                <span className="whitespace-nowrap text-xs font-medium text-white/85">
                  {node.label}
                </span>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-strong flex h-20 w-20 items-center justify-center rounded-2xl shadow-glow"
        >
          <span className="font-display text-2xl font-bold text-white">S</span>
        </motion.div>
      </div>
    </div>
  );
}
