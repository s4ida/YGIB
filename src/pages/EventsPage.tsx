import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { PageId } from '../types';
import { EVENTS_DATA } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface EventsPageProps {
  selectedSlug?: string;
  onNavigate: (page: PageId, slug?: string) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({
  selectedSlug,
  onNavigate,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'open' | 'past'>('all');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regError, setRegError] = useState('');
  const [regSubmitted, setRegSubmitted] = useState(false);

  const selectedEvent = selectedSlug
    ? EVENTS_DATA.find((e) => e.slug === selectedSlug)
    : undefined;

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.includes('@') || !regPhone.trim()) {
      setRegError('Zəhmət olmasa ad, düzgün e-poçt ünvanı və əlaqə nömrəsi daxil edin.');
      return;
    }
    setRegError('');
    setRegSubmitted(true);
  };

  if (selectedEvent) {
    return (
      <div>
        <PageHeader
          kicker={selectedEvent.category}
          title={selectedEvent.title}
          description={selectedEvent.summary}
          onNavigate={onNavigate}
          parentPage={{ id: 'events', label: 'Tədbirlər' }}
        />

        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => {
                setRegSubmitted(false);
                setRegError('');
                onNavigate('events');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#08745A] mb-8 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Bütün tədbirlərə qayıt</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-8">
                <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#064E3B]/10 bg-[#F7F5EE]">
                  <SafeImage
                    src={selectedEvent.image}
                    alt={selectedEvent.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-semibold text-[#064E3B]">
                    Tədbir proqramı və məlumat
                  </h2>
                  {selectedEvent.description.map((para, idx) => (
                    <p key={idx} className="text-base text-[#14241E]/85 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                <div className="pt-6 border-t border-[#064E3B]/10">
                  <h3 className="font-serif text-xl font-semibold text-[#064E3B] mb-4">
                    Gündəlik
                  </h3>
                  <div className="divide-y divide-[#064E3B]/10 border border-[#064E3B]/10 rounded-lg bg-[#F7F5EE]/50">
                    {selectedEvent.agenda.map((row) => (
                      <div key={row.time} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                        <span className="text-xs font-semibold text-[#08745A] tabular-nums w-32 shrink-0">
                          {row.time}
                        </span>
                        <span className="text-sm text-[#14241E] font-medium">
                          {row.topic}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-5 space-y-6">
                <div className="bg-[#F7F5EE] rounded-lg p-6 border border-[#064E3B]/12 space-y-4">
                  <h3 className="font-serif text-lg font-semibold text-[#064E3B]">
                    Tədbir detalları
                  </h3>
                  <div className="space-y-3 text-sm text-[#14241E]/85">
                    <p className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-[#08745A] shrink-0" />
                      <span>{selectedEvent.date}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#08745A] shrink-0" />
                      <span className="tabular-nums">{selectedEvent.time}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#08745A] shrink-0" />
                      <span>{selectedEvent.location}</span>
                    </p>
                    <p className="text-xs text-[#08745A] font-medium pt-1">
                      {selectedEvent.format}
                    </p>
                  </div>
                </div>

                {selectedEvent.registrationOpen ? (
                  <div className="bg-white rounded-lg p-6 border border-[#064E3B]/15">
                    <h3 className="font-serif text-xl font-semibold text-[#064E3B] mb-2">
                      İştirak üçün qeydiyyat
                    </h3>
                    <p className="text-xs text-[#14241E]/70 mb-5">
                      Nümunə qeydiyyat forması — müraciətiniz ekranda təsdiqlənəcək.
                    </p>

                    {regSubmitted ? (
                      <div className="bg-[#F7F5EE] rounded-lg p-5 border border-[#08745A]/30 space-y-2">
                        <div className="flex items-center gap-2 text-[#064E3B] font-semibold text-sm">
                          <CheckCircle2 className="w-5 h-5 text-[#08745A]" />
                          <span>Qeydiyyat sorğunuz qəbul edildi</span>
                        </div>
                        <p className="text-xs text-[#14241E]/80 leading-relaxed">
                          Təşəkkür edirik, {regName}. Nümunə tədbir qeydiyyatınız qeydə alındı.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setRegSubmitted(false);
                            setRegName('');
                            setRegEmail('');
                            setRegPhone('');
                          }}
                          className="mt-2 text-xs font-semibold text-[#08745A] hover:underline cursor-pointer"
                        >
                          Yeni qeydiyyat göndər
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleRegistrationSubmit} className="space-y-4">
                        <div>
                          <label htmlFor="ev-name" className="block text-xs font-medium text-[#14241E] mb-1.5">
                            Ad və Soyad
                          </label>
                          <input
                            id="ev-name"
                            type="text"
                            value={regName}
                            onChange={(e) => setRegName(e.target.value)}
                            placeholder="Məs: Aysel Məmmədova"
                            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#064E3B]/20 focus:outline-none focus:border-[#08745A]"
                          />
                        </div>
                        <div>
                          <label htmlFor="ev-email" className="block text-xs font-medium text-[#14241E] mb-1.5">
                            E-poçt ünvanı
                          </label>
                          <input
                            id="ev-email"
                            type="email"
                            value={regEmail}
                            onChange={(e) => setRegEmail(e.target.value)}
                            placeholder="numune@mail.az"
                            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#064E3B]/20 focus:outline-none focus:border-[#08745A]"
                          />
                        </div>
                        <div>
                          <label htmlFor="ev-phone" className="block text-xs font-medium text-[#14241E] mb-1.5">
                            Əlaqə telefonu
                          </label>
                          <input
                            id="ev-phone"
                            type="tel"
                            value={regPhone}
                            onChange={(e) => setRegPhone(e.target.value)}
                            placeholder="+994 50 000 00 00"
                            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#064E3B]/20 focus:outline-none focus:border-[#08745A]"
                          />
                        </div>
                        {regError && (
                          <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md p-2.5">
                            {regError}
                          </p>
                        )}
                        <button
                          type="submit"
                          className="w-full py-3 px-4 rounded-md bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#08745A] transition-colors cursor-pointer"
                        >
                          Qeydiyyatı təsdiqlə
                        </button>
                      </form>
                    )}
                  </div>
                ) : (
                  <div className="bg-[#F7F5EE] rounded-lg p-6 border border-[#064E3B]/12 text-sm text-[#14241E]/80">
                    Bu tədbir başa çatmış nümunə arxiv tədbiridir. Qarşıdakı tədbirlər üçün təqvimə nəzər yetirin.
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const filteredEvents = EVENTS_DATA.filter((ev) => {
    if (filterType === 'open') return ev.registrationOpen;
    if (filterType === 'past') return !ev.registrationOpen;
    return true;
  });

  return (
    <div>
      <PageHeader
        kicker="Tədbirlər təqvimi"
        title="Tədbirlər"
        description="Gənclər üçün planlaşdırılan nümunə seminarlar, vorkşoplar, konfranslar və icma görüşləri."
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#064E3B]/10">
            <button
              type="button"
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                filterType === 'all'
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-[#F7F5EE] text-[#14241E] hover:bg-[#064E3B]/10'
              }`}
            >
              Bütün tədbirlər
            </button>
            <button
              type="button"
              onClick={() => setFilterType('open')}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                filterType === 'open'
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-[#F7F5EE] text-[#14241E] hover:bg-[#064E3B]/10'
              }`}
            >
              Qarşıdakı (qeydiyyat açıq)
            </button>
            <button
              type="button"
              onClick={() => setFilterType('past')}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                filterType === 'past'
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-[#F7F5EE] text-[#14241E] hover:bg-[#064E3B]/10'
              }`}
            >
              Arxiv nümunələri
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredEvents.map((ev) => (
              <article
                key={ev.slug}
                className="bg-white rounded-lg border border-[#064E3B]/12 overflow-hidden flex flex-col justify-between hover:border-[#08745A]/50 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#F7F5EE] overflow-hidden">
                    <SafeImage
                      src={ev.image}
                      alt={ev.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#08745A] font-medium mb-2">
                      <span>{ev.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#14241E]/65">{ev.format}</span>
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#064E3B] leading-snug mb-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('events', ev.slug)}
                        className="text-left hover:text-[#08745A] transition-colors cursor-pointer"
                      >
                        {ev.title}
                      </button>
                    </h2>
                    <p className="text-sm text-[#14241E]/80 leading-relaxed mb-4">
                      {ev.summary}
                    </p>
                    <div className="space-y-1.5 text-xs text-[#14241E]/75">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#08745A] shrink-0" />
                        <span>{ev.date}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#08745A] shrink-0" />
                        <span className="tabular-nums">{ev.time}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#08745A] shrink-0" />
                        <span>{ev.location}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#064E3B]/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('events', ev.slug)}
                    className="w-full py-2.5 px-4 rounded-md bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#08745A] transition-colors cursor-pointer"
                  >
                    {ev.registrationOpen ? 'Ətraflı və qeydiyyat' : 'Tədbir icmalına bax'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
