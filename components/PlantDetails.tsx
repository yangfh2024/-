import React from 'react';
import { PlantInfo } from '../types';
import { Sprout, Sun, AlertTriangle, BookOpen, Droplets } from 'lucide-react';

interface PlantDetailsProps {
  data: PlantInfo;
}

const PlantDetails: React.FC<PlantDetailsProps> = ({ data }) => {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 animate-slide-up pb-12">
      
      {/* Title Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-green-900 mb-1">{data.name}</h2>
        <p className="text-lg italic text-green-700/60 font-serif">{data.scientificName}</p>
      </div>

      {/* Description */}
      <div className="bg-white rounded-2xl p-6 shadow-xl shadow-green-900/5 border border-green-100">
        <div className="flex items-center gap-3 mb-3 text-emerald-700">
          <BookOpen className="w-6 h-6" />
          <h3 className="text-xl font-bold">全景介绍</h3>
        </div>
        <p className="text-slate-700 leading-relaxed text-justify">
          {data.description}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Habits */}
        <div className="bg-white rounded-2xl p-6 shadow-xl shadow-green-900/5 border border-green-100">
          <div className="flex items-center gap-3 mb-3 text-amber-600">
            <Sun className="w-6 h-6" />
            <h3 className="text-xl font-bold">生物习性</h3>
          </div>
          <p className="text-slate-700 leading-relaxed text-sm">
            {data.habits}
          </p>
        </div>

        {/* Cultivation */}
        <div className="bg-white rounded-2xl p-6 shadow-xl shadow-green-900/5 border border-green-100">
          <div className="flex items-center gap-3 mb-3 text-blue-600">
            <Droplets className="w-6 h-6" />
            <h3 className="text-xl font-bold">培养方法</h3>
          </div>
          <p className="text-slate-700 leading-relaxed text-sm">
            {data.cultivation}
          </p>
        </div>
      </div>

      {/* Precautions */}
      <div className="bg-red-50 rounded-2xl p-6 shadow-sm border border-red-100">
        <div className="flex items-center gap-3 mb-3 text-red-600">
          <AlertTriangle className="w-6 h-6" />
          <h3 className="text-xl font-bold">注意事项</h3>
        </div>
        <p className="text-slate-800 leading-relaxed font-medium">
          {data.precautions}
        </p>
      </div>
      
    </div>
  );
};

export default PlantDetails;
