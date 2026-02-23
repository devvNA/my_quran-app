import React, { useEffect, useState, useRef } from 'react';
import { ChevronLeft, Search, ChevronDown, X } from 'lucide-react';
import { SurahDetail } from '../types';

export default function SurahDetailView({ surahId, onBack }: { surahId: number, onBack: () => void }) {
  const [surah, setSurah] = useState<SurahDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [showJumpModal, setShowJumpModal] = useState(false);
  const [jumpAyat, setJumpAyat] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch(`https://equran.id/api/v2/surat/${surahId}`)
      .then(res => res.json())
      .then(data => {
        setSurah(data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [surahId]);

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const ayatNumber = parseInt(jumpAyat);
    if (surah && ayatNumber > 0 && ayatNumber <= surah.jumlahAyat) {
      const element = document.getElementById(`ayat-${ayatNumber}`);
      if (element && scrollContainerRef.current) {
        const containerTop = scrollContainerRef.current.getBoundingClientRect().top;
        const elementTop = element.getBoundingClientRect().top;
        const currentScroll = scrollContainerRef.current.scrollTop;
        
        scrollContainerRef.current.scrollTo({
          top: currentScroll + elementTop - containerTop - 20,
          behavior: 'smooth'
        });
      }
      setShowJumpModal(false);
      setJumpAyat('');
    } else {
      alert(`Please enter a valid Ayat number between 1 and ${surah?.jumlahAyat}`);
    }
  };

  if (loading || !surah) {
    return (
      <div className="flex flex-col h-full bg-white relative">
        <div className="bg-[#118C74] text-white pt-12 pb-4 px-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center">
            <ChevronLeft className="w-7 h-7" />
            <span className="text-lg ml-0.5 font-medium">Surah</span>
          </button>
          <h1 className="text-lg font-medium">My Qur'an</h1>
          <Search className="w-6 h-6" />
        </div>
        <div className="flex-1 flex justify-center items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#118C74]"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="bg-[#118C74] text-white pt-12 pb-4 px-4 flex items-center justify-between z-20">
        <button onClick={onBack} className="flex items-center">
          <ChevronLeft className="w-7 h-7" />
          <span className="text-lg ml-0.5 font-medium">Surah</span>
        </button>
        <h1 className="text-lg font-medium">My Qur'an</h1>
        <Search className="w-6 h-6" />
      </div>

      <div className="flex-1 overflow-y-auto" ref={scrollContainerRef}>
        {/* Hero Section */}
        <div className="px-5 pt-6 pb-8 flex flex-col items-center relative z-10">
          <div className="bg-[#118C74] w-full rounded-[2.5rem] pt-10 pb-12 px-8 text-center text-white relative overflow-hidden shadow-lg">
            {/* Decorative background pattern (simulated with CSS) */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent bg-[length:20px_20px]"></div>
            
            <h2 className="text-5xl font-bold mb-4 font-arabic leading-tight" dir="rtl">{surah.nama}</h2>
            <h3 className="text-2xl font-semibold mb-1 tracking-wide">{surah.namaLatin}</h3>
            <p className="text-[0.9rem] opacity-90 font-medium">
              {surah.tempatTurun === 'Mekah' ? 'Makkiyah' : 'Madaniyah'} • {surah.jumlahAyat} Ayat
            </p>
          </div>
          
          {/* Jump to Ayat Button */}
          <button 
            onClick={() => setShowJumpModal(true)}
            className="bg-[#118C74] text-white px-5 py-2.5 rounded-full flex items-center shadow-md -mt-6 relative z-20 border-4 border-white"
          >
            <span className="text-sm font-medium">Jump to Ayat</span>
            <ChevronDown className="w-4 h-4 ml-1.5" />
          </button>
        </div>

        {/* Ayahs List */}
        <div className="px-5 pb-12">
          {surah.ayat.map((ayah) => (
            <div key={ayah.nomorAyat} id={`ayat-${ayah.nomorAyat}`} className="py-6 border-b border-gray-100 last:border-0">
              <div className="flex justify-between items-start mb-6">
                <div className="w-9 h-9 rounded-full bg-[#118C74] text-white flex items-center justify-center text-[0.9rem] font-medium shrink-0 mt-1 shadow-sm">
                  {ayah.nomorAyat}
                </div>
                <div className="flex-1 ml-4 text-right">
                  <p className="text-3xl leading-loose font-arabic text-gray-900" dir="rtl">
                    {ayah.teksArab}
                  </p>
                </div>
              </div>
              <div className="pl-13">
                <p className="text-[#118C74] italic mb-3 leading-relaxed text-[1.05rem]">
                  {ayah.teksLatin}
                </p>
                <p className="text-gray-800 leading-relaxed text-[0.95rem]">
                  {ayah.teksIndonesia}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Jump to Ayat Modal */}
      {showJumpModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Jump to Ayat</h3>
              <button onClick={() => setShowJumpModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleJump}>
              <p className="text-sm text-gray-500 mb-4">
                Enter ayat number between 1 and {surah.jumlahAyat}
              </p>
              <input
                type="number"
                min="1"
                max={surah.jumlahAyat}
                value={jumpAyat}
                onChange={(e) => setJumpAyat(e.target.value)}
                placeholder="Ayat number"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-[#118C74] focus:border-transparent"
                autoFocus
              />
              <button
                type="submit"
                className="w-full bg-[#118C74] text-white font-medium rounded-xl py-3 hover:bg-[#0e7662] transition-colors"
              >
                Go to Ayat
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
