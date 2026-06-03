import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Flame, Users, Sparkles, ChevronRight } from 'lucide-react';

interface VideoSegment {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  timeline: { time: string; text: string }[];
  tags: string[];
}

const PREVIEW_VIDEOS: VideoSegment[] = [
  {
    id: 'charcoal-mastery',
    title: 'Kebab Mastery & Flames',
    subtitle: 'The Art of the Open Hearth',
    description: 'Observe our grillmasters skewering seasoned meats, turning them slowly over searing embers. Watch the fat sizzle over the hot coal bed, and see juicy kebab pieces being served hot and gently dipped into our creamy garlic sahawiq side dips.',
    url: 'https://cdn.imageurlgenerator.com/uploads/75432d02-7f0d-4344-be37-7b31c3a12e0f.mp4',
    tags: ['Hearth Grilling', 'Jojo Kebab', 'Garlic Hummus Dip'],
    timeline: [
      { time: '0:01', text: 'Platter of glistening spiced skewers straight from the flames' },
      { time: '0:04', text: 'Meat dripping juice over live coals' },
      { time: '0:08', text: 'Serving charcoal Jojo kebabs and seekhs on wooden platters' },
      { time: '0:15', text: 'Delicious fork-dip into seasoned creamy garlic dip' }
    ]
  },
  {
    id: 'heritage-mandi',
    title: 'The Tandoor & Underground Mandi',
    subtitle: 'The Genesis of Smoke & Flavor',
    description: 'Witness our gold-neon illuminated sign leading to the burning fire chambers. Watch our native Yemeni chefs lift whole carcasses of authentic spiced mutton and poultry, steaming and slow-dripping over burning charcoal pits.',
    url: 'https://cdn.imageurlgenerator.com/uploads/fd62c025-51c1-464d-8358-75cf1102a497.mp4',
    tags: ['Traditional Pit', 'Yemeni Spices', 'Mutton Mandi'],
    timeline: [
      { time: '0:01', text: 'Mehrab Mandi gold-neon sign glowing' },
      { time: '0:03', text: 'Whole seasoned mutton lifted from underground charcoal tandoor' },
      { time: '0:07', text: 'Native chefs separating tender steam-cooked meat' },
      { time: '0:12', text: 'Rice infused with natural wood-smoke flavors' }
    ]
  },
  {
    id: 'custom-serving',
    title: 'The Art of Traditional Serving',
    subtitle: 'Warm Yemeni Table Welcomes',
    description: 'Experience pure Arabic hospitality. From servers in traditional white dress laying down clay containers of steaming Maraq soup, opening foil packets of slow-cooked meat, and presenting tandoor-baked Malawah, to the final pouring of hot Suleimani tea.',
    url: 'https://cdn.imageurlgenerator.com/uploads/12a90e22-4f30-40ef-bb67-d2901762f137.mp4',
    tags: ['Traditional Service', 'Majlis Dining', 'Suleimani Tea'],
    timeline: [
      { time: '0:01', text: 'Welcome trays laid down by dressed servers' },
      { time: '0:04', text: 'Clay stew cooked and bubbling' },
      { time: '0:09', text: 'Opening foil-wrapped mutton over rice base' },
      { time: '0:14', text: 'Pouring hot, fresh mint-cardamom Suleimani tea' }
    ]
  }
];

export default function VideoPreview() {
  const [activeSegment, setActiveSegment] = useState<VideoSegment>(PREVIEW_VIDEOS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Restart video play on active segment change
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      if (isPlaying) {
        videoRef.current.play().catch(() => {
          setIsPlaying(false);
        });
      }
    }
  }, [activeSegment]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="restaurant-video-preview" className="py-24 bg-[#14100E] border-t border-brand-gold/15 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/3 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Title Block */}
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-brand-gold uppercase text-[11px] font-medium tracking-[2.5px] block mb-2">
            The Feast in Motion
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-2 tracking-wide leading-tight">
            Watch Our Restaurant Story
          </h2>
          <p className="text-brand-muted text-xs font-serif italic max-w-xl mx-auto mt-2 opacity-80">
            "Authentic prep, open flame pit magic, and royal tables — brought to life."
          </p>
          <div className="w-12 h-[1px] bg-brand-gold/25 mt-4"></div>
        </div>

        {/* Dynamic Video Grid Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Video Viewport (8 Columns) */}
          <div className="lg:col-span-8 flex flex-col justify-between bg-[#1A1512] border border-brand-gold/15 overflow-hidden rounded-lg shadow-2xl relative">
            
            {/* The Video Container */}
            <div className="relative aspect-video w-full bg-black overflow-hidden group">
              <video
                ref={videoRef}
                src={activeSegment.url}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover transition-transform duration-700"
              />
              {/* Subtle filmic filter overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none"></div>

              {/* Gold border decorative neon lines inside player */}
              <div className="absolute inset-2 border border-brand-gold/10 pointer-events-none rounded-sm"></div>

              {/* Direct Player Badges */}
              <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-brand-bg/80 backdrop-blur-md border border-brand-gold/20 text-brand-gold text-[10px] uppercase font-bold tracking-widest px-2.5 py-1.5 rounded-sm">
                <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" /> Live Kitchen Preview
              </span>

              {/* Controls UI overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-90 transition-opacity">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="p-2.5 bg-brand-gold text-brand-bg hover:bg-brand-hover-gold rounded-full transition-transform active:scale-95 shadow-md cursor-pointer"
                    aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-brand-bg" /> : <Play className="w-4 h-4 fill-brand-bg" />}
                  </button>
                  <button
                    onClick={toggleMute}
                    className="p-2.5 bg-[#181411]/85 border border-brand-gold/15 text-brand-gold hover:text-brand-hover-gold rounded-full transition-all active:scale-95 shadow-md cursor-pointer"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>

                <div className="hidden sm:flex flex-wrap gap-1.5 justify-end">
                  {activeSegment.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-black/60 border border-brand-gold/10 rounded-sm text-brand-muted text-[10px] font-sans"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sync Overlay Timelines (Visual representation of what happens) */}
            <div className="p-4 sm:p-6 bg-[#181411] border-t border-brand-gold/10">
              <h4 className="text-white text-xs uppercase tracking-widest font-semibold mb-3 flex items-center gap-2">
                <Flame className="w-3.5 h-3.5 text-brand-gold" /> Timeline Breakdown
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[11px] text-brand-muted">
                {activeSegment.timeline.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col gap-1 p-2.5 bg-[#1C1815] border border-brand-gold/5 rounded hover:border-brand-gold/25 transition-all duration-300"
                  >
                    <span className="text-brand-gold font-mono font-bold tracking-wide">{item.time}</span>
                    <p className="line-clamp-2 leading-relaxed text-[10px]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Video Selector Panel (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <span className="text-brand-gold uppercase text-[10px] font-bold tracking-[2px] block px-1">
                Select Preview Video
              </span>
              
              <div className="flex flex-col gap-3">
                {PREVIEW_VIDEOS.map((video) => {
                  const isActive = video.id === activeSegment.id;
                  return (
                    <button
                      key={video.id}
                      onClick={() => setActiveSegment(video)}
                      className={`w-full text-left p-4 rounded-lg border flex flex-col justify-between transition-all duration-300 cursor-pointer overflow-hidden relative group ${
                        isActive
                          ? 'bg-[#1C1714] border-brand-gold/45 shadow-lg shadow-brand-gold/5'
                          : 'bg-[#161210]/60 border-brand-gold/10 hover:border-brand-gold/25'
                      }`}
                    >
                      {/* Active gold stripe decoration */}
                      {isActive && (
                        <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-gold" />
                      )}

                      <div className="flex flex-col gap-1 pl-1.5">
                        <span className="text-[10px] text-brand-gold/75 font-serif font-medium tracking-wide uppercase">
                          {video.subtitle}
                        </span>
                        <h3 className="text-sm font-sans font-semibold text-white tracking-wide group-hover:text-brand-gold transition-colors">
                          {video.title}
                        </h3>
                        <p className="text-[11px] text-brand-muted leading-relaxed line-clamp-2 mt-1.5">
                          {video.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3 pl-1.5 border-t border-brand-gold/5 pt-2.5">
                        <span className="text-[10px] font-mono font-medium text-brand-gold/45 block">
                          HD • LOOP STREAMING
                        </span>
                        <span className="text-xs text-brand-gold flex items-center gap-[1px] opacity-0 group-hover:opacity-100 transition-opacity">
                          View <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Experience callout banner */}
            <div className="bg-[#1C1714] border border-brand-gold/15 rounded-lg p-5 flex items-center gap-4 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 w-24 h-24 bg-brand-gold/5 blur-xl rounded-full pointer-events-none" />
              <div className="w-10 h-10 bg-brand-gold/10 border border-brand-gold/20 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-[13px] font-medium text-brand-gold">Experience Majlis Seating</h4>
                <p className="text-brand-muted text-[10px] leading-relaxed mt-1">
                  Both our flagship Kochi and Kozhikode branches offers traditional floors for communal dining.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
