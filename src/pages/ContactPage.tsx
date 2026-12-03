import React, { useState } from 'react';
import { Mail, MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';
import { PageId } from '../types';
import { SITE_INFO } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !subject.trim() || !message.trim()) {
      setErrorMsg('Zəhmət olmasa bütün tələb olunan sahələri düzgün doldurun.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        kicker="Bizimlə əlaqə"
        title="Əlaqə"
        description="Əməkdaşlıq təklifləri, layihələr və ya tədbirlərlə bağlı suallarınız üçün bizə yazın."
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#064E3B] text-white rounded-xl p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#E7B83F] uppercase mb-2">
                    Əlaqə məlumatları (Nümunə)
                  </p>
                  <h2 className="font-serif text-2xl font-semibold">
                    {SITE_INFO.organizationName}
                  </h2>
                </div>

                <div className="space-y-4 text-sm text-white/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#E7B83F] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-white">Ünvan</p>
                      <p className="mt-0.5">{SITE_INFO.contact.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#E7B83F] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-white">E-poçt</p>
                      <p className="mt-0.5">{SITE_INFO.contact.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#E7B83F] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-white">Telefon</p>
                      <p className="mt-0.5 tabular-nums">{SITE_INFO.contact.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#E7B83F] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-white">İş saatları</p>
                      <p className="mt-0.5">{SITE_INFO.contact.workingHours}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 text-xs text-[#E7B83F]/90 leading-relaxed">
                  {SITE_INFO.contact.socialNote}
                </div>
              </div>

              <div className="bg-[#F7F5EE] rounded-lg p-6 border border-[#064E3B]/10 text-xs text-[#14241E]/80 leading-relaxed">
                {SITE_INFO.sampleContentNotice}
              </div>
            </div>

            {/* Contact Message Form */}
            <div className="lg:col-span-7 bg-[#F7F5EE] rounded-xl p-6 sm:p-10 border border-[#064E3B]/12">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#064E3B] mb-2">
                Mesaj göndərin
              </h2>
              <p className="text-sm text-[#14241E]/75 mb-8">
                Müraciətinizlə bağlı qısa məlumat daxil edin. (Nümunə əlaqə forması)
              </p>

              {submitted ? (
                <div className="bg-white rounded-lg p-8 border border-[#08745A]/30 space-y-4">
                  <div className="flex items-center gap-3 text-[#064E3B]">
                    <CheckCircle2 className="w-7 h-7 text-[#08745A] shrink-0" />
                    <h3 className="font-serif text-xl font-semibold">
                      Mesajınız göndərildi
                    </h3>
                  </div>
                  <p className="text-sm text-[#14241E]/80 leading-relaxed">
                    Təşəkkür edirik, <strong>{name}</strong>. &ldquo;{subject}&rdquo; mövzulu mesajınız nümunə əlaqə forması vasitəsilə qeydə alındı.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="inline-flex items-center px-5 py-2.5 rounded-md bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#08745A] transition-colors cursor-pointer"
                  >
                    Yeni mesaj yaz
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                        Ad və Soyad *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Adınız və soyadınız"
                        className="w-full px-4 py-2.5 text-sm rounded-md bg-white border border-[#064E3B]/20 text-[#14241E] focus:outline-none focus:border-[#08745A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                        E-poçt ünvanı *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="numune@mail.az"
                        className="w-full px-4 py-2.5 text-sm rounded-md bg-white border border-[#064E3B]/20 text-[#14241E] focus:outline-none focus:border-[#08745A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-subject" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                      Mövzu *
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Müraciətin mövzusu"
                      className="w-full px-4 py-2.5 text-sm rounded-md bg-white border border-[#064E3B]/20 text-[#14241E] focus:outline-none focus:border-[#08745A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                      Mesajınız *
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Sualınızı və ya təklifinizi buraya yazın..."
                      className="w-full px-4 py-2.5 text-sm rounded-md bg-white border border-[#064E3B]/20 text-[#14241E] focus:outline-none focus:border-[#08745A]"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md p-3">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#08745A] transition-colors cursor-pointer"
                  >
                    Mesajı göndər
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
