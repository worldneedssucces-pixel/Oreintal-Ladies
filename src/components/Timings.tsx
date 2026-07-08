import { useState, useEffect } from 'react';
import { Clock, Calendar, CheckCircle2, AlertCircle, Heart } from 'lucide-react';
import { OPERATING_HOURS } from '../data';
import { getKarachiTimeStatus, KarachiTimeStatus } from '../utils';

export default function Timings() {
  const [status, setStatus] = useState<KarachiTimeStatus | null>(null);

  useEffect(() => {
    setStatus(getKarachiTimeStatus());
    const interval = setInterval(() => {
      setStatus(getKarachiTimeStatus());
    }, 15000); // Check status every 15 seconds
    return () => clearInterval(interval);
  }, []);

  // Sort days in standard business order starting with Monday
  const order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const sortedHours = [...OPERATING_HOURS].sort((a, b) => order.indexOf(a.day) - order.indexOf(b.day));

  // Utility to convert 24h format string (e.g. "08:30") to readable 12h format
  const formatTimeStr = (timeStr: string) => {
    const [hrsStr, minsStr] = timeStr.split(':');
    const hrs = parseInt(hrsStr, 10);
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    const formattedHrs = hrs % 12 || 12;
    return `${formattedHrs}:${minsStr} ${ampm}`;
  };

  return (
    <section className="py-16 bg-white overflow-hidden relative" id="timings-section">
      {/* Delicate background decoration */}
      <div className="absolute top-1/2 left-0 w-24 h-24 bg-pink-50 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-4 right-0 w-32 h-32 bg-rose-50 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Status & Clock */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pink-50 text-pink-600 font-bold text-xs uppercase tracking-wide">
              <Clock className="w-4 h-4 text-pink-500" />
              Realtime Studio Status
            </div>
            
            <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              Flexible Timings <br />
              <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                Designed for Busy Ladies
              </span>
            </h2>
            
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              We understand you balance family, work, and life. That’s why we stay open late till <strong className="text-pink-600">9:00 PM (and 9:30 PM on Tuesdays)</strong>. Pop in before chores, after work, or join our specialized Sunday slot.
            </p>

            {/* Large dynamic card showing current timing */}
            {status && (
              <div
                className={`p-6 rounded-3xl border text-left shadow-lg transition-all duration-300 ${
                  status.isOpen
                    ? 'bg-gradient-to-br from-emerald-50/50 to-white border-emerald-100 shadow-emerald-50/40'
                    : 'bg-gradient-to-br from-rose-50/50 to-white border-rose-100 shadow-rose-50/40'
                }`}
                id="timings-interactive-status-card"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-gray-400 font-semibold">
                    Karachi Standard Time
                  </span>
                  <span className="text-lg font-mono font-bold text-gray-800">
                    {status.currentTimeStr}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {status.isOpen ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500 fill-emerald-50" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-rose-500 fill-rose-50" />
                    )}
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold ${status.isOpen ? 'text-emerald-800' : 'text-rose-800'}`}>
                      {status.isOpen ? 'Yes, We Are Open!' : 'We Are Closed Right Now'}
                    </h4>
                    <p className="text-gray-500 text-xs mt-1 leading-snug">
                      {status.nextStatusMessage}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100/80 flex items-center justify-between text-[11px] text-gray-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-pink-400" />
                    Today: {status.dayName}
                  </span>
                  <span>Hours Today: {status.hoursToday}</span>
                </div>
              </div>
            )}

            {/* Note on Sunday slot */}
            <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100 text-amber-800 text-xs text-left leading-relaxed">
              <strong>✨ Important Sunday Slot Note:</strong> Gym is open on Sundays exclusively from <strong>3:30 PM to 5:00 PM</strong> for members who prefer a weekend fat-burn boost!
            </div>
          </div>

          {/* Right Column: Complete Weekly Schedule Table */}
          <div className="lg:col-span-7 bg-pink-50/45 p-6 md:p-8 rounded-3xl border border-pink-100/60 shadow-inner">
            <h3 className="font-sans text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Heart className="w-5 h-5 fill-pink-500 text-pink-500" />
              Weekly Operating Schedule
            </h3>

            <div className="space-y-3" id="timings-weekly-list">
              {sortedHours.map((schedule) => {
                const isToday = status?.dayName === schedule.day;
                return (
                  <div
                    key={schedule.day}
                    className={`flex items-center justify-between p-3.5 rounded-xl transition-all duration-200 ${
                      isToday
                        ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md scale-[1.02] border-0'
                        : 'bg-white border border-gray-100 hover:border-pink-100'
                    }`}
                    id={`timing-row-${schedule.day.toLowerCase()}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2.5 h-2.5 rounded-full ${isToday ? 'bg-white animate-pulse' : 'bg-pink-300'}`} />
                      <span className={`font-semibold text-sm ${isToday ? 'text-white' : 'text-gray-700'}`}>
                        {schedule.day}
                      </span>
                      {isToday && (
                        <span className="bg-white/20 text-white text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full">
                          Today
                        </span>
                      )}
                    </div>

                    <div className="text-right">
                      <span className={`font-mono text-xs font-semibold ${isToday ? 'text-white' : 'text-gray-600'}`}>
                        {formatTimeStr(schedule.open)} – {formatTimeStr(schedule.close)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
