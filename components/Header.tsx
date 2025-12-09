import React from 'react';
import { Leaf } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 flex flex-col items-center justify-center text-center px-4">
      <div className="flex items-center space-x-3 mb-2">
        <div className="bg-green-600 p-2.5 rounded-xl shadow-lg shadow-green-600/20">
          <Leaf className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-800 to-emerald-600">
          植物识别专家
        </h1>
      </div>
      <p className="text-emerald-700/80 max-w-md text-sm sm:text-base font-medium">
        上传植物照片，AI 智能生成全景介绍与养护指南
      </p>
    </header>
  );
};

export default Header;
