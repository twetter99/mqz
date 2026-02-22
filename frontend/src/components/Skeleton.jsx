import React from 'react';
import { motion } from 'framer-motion';

// Skeleton base component
const Skeleton = ({ className = '', animate = true }) => {
  return (
    <motion.div
      className={`bg-white/5 rounded-lg ${className}`}
      animate={animate ? {
        opacity: [0.5, 0.8, 0.5],
      } : {}}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  );
};

// Card Skeleton para servicios, achievements, etc.
export const CardSkeleton = () => {
  return (
    <div className="glass-card rounded-3xl p-8">
      <Skeleton className="w-14 h-14 rounded-2xl mb-6" />
      <Skeleton className="h-8 w-3/4 mb-4" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-5/6 mb-6" />
      <div className="space-y-3">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    </div>
  );
};

// Stats Skeleton
export const StatSkeleton = () => {
  return (
    <div className="glass-card rounded-3xl p-8 text-center">
      <Skeleton className="w-12 h-12 rounded-full mx-auto mb-4" />
      <Skeleton className="h-12 w-20 mx-auto mb-3" />
      <Skeleton className="h-4 w-32 mx-auto" />
    </div>
  );
};

// Achievement Card Skeleton
export const AchievementSkeleton = () => {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
      <div className="flex items-center justify-between mb-4">
        <Skeleton className="w-8 h-8 rounded-full" />
        <Skeleton className="w-16 h-8 rounded-full" />
      </div>
      <Skeleton className="h-6 w-3/4 mb-3" />
      <Skeleton className="h-4 w-24 mb-4 rounded-full" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-5/6 mb-4" />
      <div className="pt-3 border-t border-white/10">
        <Skeleton className="h-4 w-32" />
      </div>
    </div>
  );
};

// Race Card Skeleton
export const RaceSkeleton = () => {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
      <div className="grid grid-cols-12 gap-6 items-center">
        <div className="col-span-2">
          <Skeleton className="w-16 h-16 rounded-lg" />
        </div>
        <div className="col-span-6 space-y-3">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="col-span-4 space-y-2">
          <Skeleton className="h-8 w-24 rounded-full mx-auto" />
          <Skeleton className="h-4 w-20 mx-auto" />
        </div>
      </div>
    </div>
  );
};

// Team Member Skeleton
export const TeamMemberSkeleton = () => {
  return (
    <div className="glass-card rounded-3xl p-8">
      <Skeleton className="w-24 h-24 rounded-full mx-auto mb-4" />
      <Skeleton className="h-6 w-32 mx-auto mb-2" />
      <Skeleton className="h-4 w-24 mx-auto mb-6 rounded-full" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-3/4 mb-6" />
      <div className="flex justify-center space-x-2 mb-4">
        <Skeleton className="w-12 h-6 rounded-full" />
        <Skeleton className="w-12 h-6 rounded-full" />
        <Skeleton className="w-12 h-6 rounded-full" />
      </div>
    </div>
  );
};

// Image Skeleton con blur effect
export const ImageSkeleton = ({ className = '' }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Skeleton className="w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
    </div>
  );
};

// Grid Skeleton reutilizable
export const GridSkeleton = ({ count = 6, SkeletonComponent = CardSkeleton, columns = 3 }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${columns} gap-8`}>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonComponent key={index} />
      ))}
    </div>
  );
};

// Loading Spinner para botones
export const ButtonSpinner = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <motion.div
      className={`border-2 border-white border-t-transparent rounded-full ${sizeClasses[size]}`}
      animate={{ rotate: 360 }}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        ease: "linear"
      }}
    />
  );
};

// Full Page Loader
export const PageLoader = () => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="glass-card rounded-3xl p-8 flex flex-col items-center">
        <motion.div
          className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <p className="text-white mt-4 text-lg">Cargando...</p>
      </div>
    </div>
  );
};

export default Skeleton;
