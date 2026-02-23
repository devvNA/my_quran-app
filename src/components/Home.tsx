import React, { useEffect, useState } from 'react';
import { Search, Mic, Home as HomeIcon, Clock, Compass, User, ChevronRight } from 'lucide-react';
import { Surah } from '../types';

export default function Home({ onSelectSurah }: { onSelectSurah: (id: number) => void }) {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('https://equran.id/api/v2/surat')
      .then(res => res.json())
      .then(data => {
        setSurahs(data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredSurahs = surahs.filter(s => 
    s.namaLatin.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-[2.5rem] font-bold text-[#118C74] mb-6 tracking-tight">My Qur'an...</h1>
        
        {/* Search Bar */}
        <div className="relative flex items-center bg-[#f3f4f6] rounded-full px-4 py-3.5 mb-6">
          <Search className="w-5 h-5 text-[#118C74] mr-3" />
          <input 
            type="text" 
            placeholder="Search Surah, Ayah..." 
            className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400 font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Mic className="w-5 h-5 text-[#118C74] ml-3" />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button className="flex-1 pb-3 text-center font-semibold text-[#118C74] border-b-[3px] border-[#118C74]">
            Surah
          </button>
          <button className="flex-1 pb-3 text-center font-medium text-gray-400">
            Juz
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-5 pb-24">
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#118C74]"></div>
          </div>
        ) : (
          <div className="space-y-0">
            {filteredSurahs.map((surah) => (
              <div 
                key={surah.nomor}
                onClick={() => onSelectSurah(surah.nomor)}
                className="flex items-center py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div className="w-12 text-2xl font-medium text-[#118C74]">
                  {surah.nomor}.
                </div>
                <div className="flex-1 ml-1">
                  <h3 className="text-[1.35rem] font-medium text-gray-900 leading-tight">{surah.namaLatin}</h3>
                  <p className="text-[0.9rem] text-gray-500 mt-1">
                    {surah.tempatTurun === 'Mekah' ? 'Makkah' : 'Madinah'}, {surah.jumlahAyat} Ayat
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#118C74]" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 flex justify-around items-center py-3 px-2 pb-6 z-20">
        <button className="flex flex-col items-center text-[#118C74]">
          <HomeIcon className="w-6 h-6 mb-1" fill="currentColor" />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center text-gray-400">
          <Clock className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Prayer Times</span>
        </button>
        <button className="flex flex-col items-center text-gray-400">
          <Compass className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Qibla</span>
        </button>
        <button className="flex flex-col items-center text-gray-400">
          <User className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </div>
  );
}
