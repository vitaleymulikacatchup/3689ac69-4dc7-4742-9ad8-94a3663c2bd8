import React from 'react';

const LaptopShowcase = () => {
  return (
    <div className="geometric-bg py-16 px-4">
      <div className="laptop-container">
        {/* Laptop Screen */}
        <div className="laptop-screen p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-brand-purple rounded flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
              <div className="text-brand-purple font-bold text-lg">WOW уроки</div>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <span>Про нас</span>
              <span>WOW уроки</span>
              <span>Книги</span>
              <span>info@svs.com.ua</span>
              <span>044-5</span>
            </div>
          </div>
          
          {/* Grade Selection */}
          <div className="flex justify-center space-x-2 mb-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((grade) => (
              <div key={grade} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg mb-2 flex items-center justify-center">
                  <div className="w-12 h-12 bg-blue-200 rounded"></div>
                </div>
                <div className="text-xs text-gray-600">{grade} клас</div>
              </div>
            ))}
          </div>
          
          {/* Content Area */}
          <div className="flex">
            {/* Sidebar */}
            <div className="w-1/4 pr-4">
              <div className="text-sm font-semibold mb-4">Готові підручники</div>
              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span>Готові підручники (2)</span>
                </div>
              </div>
              
              <div className="mt-6">
                <div className="text-sm font-semibold mb-4">Клас</div>
                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>0 клас (0)</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-2 bg-blue-500" checked />
                    <span>1 клас (522)</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>2 клас (391)</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>3 клас (402)</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>4 клас (443)</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>5 клас (397)</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>6 клас (417)</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>7 клас (446)</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Main Content */}
            <div className="w-3/4">
              <div className="flex justify-end mb-4">
                <button className="text-xs bg-gray-100 px-3 py-1 rounded">Сортувати за ціною</button>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {/* Book 1 */}
                <div className="text-center">
                  <div className="w-full h-32 bg-orange-400 rounded-lg mb-2 flex items-center justify-center">
                    <div className="text-white font-bold text-xs">Освітньо-електронний ресурс з Математики 1 клас</div>
                  </div>
                  <div className="text-xs text-gray-600 mb-1">Освітньо-електронний ресурс з Математики 1 клас</div>
                  <div className="text-sm font-bold">240 грн.</div>
                </div>
                
                {/* Book 2 */}
                <div className="text-center">
                  <div className="w-full h-32 bg-red-500 rounded-lg mb-2 flex items-center justify-center">
                    <div className="text-white font-bold text-xs">УКРАЇНСЬКА МОВА ТА ЧИТАННЯ</div>
                  </div>
                  <div className="text-xs text-gray-600 mb-1">Освітньо-електронний ресурс з української мови та читання 1 клас</div>
                  <div className="text-sm font-bold">240 грн.</div>
                </div>
                
                {/* Book 3 */}
                <div className="text-center">
                  <div className="w-full h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg mb-2 flex items-center justify-center">
                    <div className="text-white font-bold text-xs">Підготовка та удосконалення навчального логічного мислення</div>
                  </div>
                  <div className="text-xs text-gray-600 mb-1">Підготовка та удосконалення навчального логічного мислення матеріалу</div>
                  <div className="text-sm font-bold">240 грн.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Laptop Base */}
        <div className="laptop-base h-8 flex items-center justify-center">
          <div className="w-16 h-2 bg-gray-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default LaptopShowcase;