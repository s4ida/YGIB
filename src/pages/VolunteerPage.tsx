import React, { useState } from 'react';
import { CheckCircle2, HeartHandshake } from 'lucide-react';
import { PageId } from '../types';
import { IMAGES, VOLUNTEER_INFO } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface VolunteerPageProps {
  onNavigate: (page: PageId) => void;
}

export const VolunteerPage: React.FC<VolunteerPageProps> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [education, setEducation] = useState('');
  const [area, setArea] = useState(VOLUNTEER_INFO.areas[0]);
  const [motivation, setMotivation] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes('@') || !phone.trim() || !motivation.trim()) {
      setErrorMsg('Zəhmət olmasa ad və soyad, düzgün e-poçt, telefon və motivasiya qeydini doldurun.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        kicker="Könüllülük proqramı"
        title="Könüllü ol"
        description={VOLUNTEER_INFO.subtitle}
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#064E3B]/10 bg-[#F7F5EE]">
                <SafeImage
                  src={IMAGES.volunteerAction}
                  alt="Könüllü gənclər icma aksiyasında"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#064E3B] mb-4">
                  Könüllülük sizə nə qazandırır?
                </h2>
                <div className="space-y-4">
                  {VOLUNTEER_INFO.benefits.map((b) => (
                    <div
                      key={b.title}
                      className="bg-[#F7F5EE] rounded-lg p-4 border border-[#064E3B]/10"
                    >
                      <h3 className="text-sm font-semibold text-[#064E3B] mb-1">
                        {b.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#14241E]/80 leading-relaxed">
                        {b.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Application Form */}
            <div className="lg:col-span-7 bg-[#F7F5EE] rounded-xl p-6 sm:p-10 border border-[#064E3B]/12">
              <div className="flex items-center gap-3 mb-2">
                <HeartHandshake className="w-6 h-6 text-[#08745A]" />
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#064E3B]">
                  Könüllü müraciət forması
                </h2>
              </div>
              <p className="text-sm text-[#14241E]/75 mb-8">
                Aşağıdakı məlumatları dolduraraq könüllülük proqramına müraciət edə bilərsiniz. (Nümunə forma — real backend qoşulana qədər ekranda təsdiq göstərir.)
              </p>

              {submitted ? (
                <div className="bg-white rounded-lg p-8 border border-[#08745A]/30 space-y-4">
                  <div className="flex items-center gap-3 text-[#064E3B]">
                    <CheckCircle2 className="w-7 h-7 text-[#08745A] shrink-0" />
                    <h3 className="font-serif text-xl font-semibold">
                      Müraciətiniz uğurla qəbul edildi
                    </h3>
                  </div>
                  <p className="text-sm text-[#14241E]/80 leading-relaxed">
                    Təşəkkür edirik, <strong>{fullName}</strong>. Seçdiyiniz <strong>{area}</strong> istiqaməti üzrə müraciətiniz qeydə alındı. Təşkilat nümayəndələri sizinlə {email} üzərindən əlaqə saxlayacaq.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setAge('');
                      setEducation('');
                      setMotivation('');
                    }}
                    className="inline-flex items-center px-5 py-2.5 rounded-md bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#08745A] transition-colors cursor-pointer"
                  >
                    Yeni müraciət göndər
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="vol-name" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                        Ad və Soyad *
                      </label>
                      <input
                        id="vol-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Məs: Orxan Əliyev"
                        className="w-full px-4 py-2.5 text-sm rounded-md bg-white border border-[#064E3B]/20 text-[#14241E] focus:outline-none focus:border-[#08745A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="vol-age" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                        Yaş
                      </label>
                      <input
                        id="vol-age"
                        type="number"
                        min={16}
                        max={45}
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="Məs: 21"
                        className="w-full px-4 py-2.5 text-sm rounded-md bg-white border border-[#064E3B]/20 text-[#14241E] focus:outline-none focus:border-[#08745A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="vol-email" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                        E-poçt ünvanı *
                      </label>
                      <input
                        id="vol-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="orxan@numune.az"
                        className="w-full px-4 py-2.5 text-sm rounded-md bg-white border border-[#064E3B]/20 text-[#14241E] focus:outline-none focus:border-[#08745A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="vol-phone" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                        Əlaqə telefonu *
                      </label>
                      <input
                        id="vol-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+994 50 000 00 00"
                        className="w-full px-4 py-2.5 text-sm rounded-md bg-white border border-[#064E3B]/20 text-[#14241E] focus:outline-none focus:border-[#08745A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="vol-edu" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                      Təhsil müəssisəsi və ya fəaliyyət sahəsi
                    </label>
                    <input
                      id="vol-edu"
                      type="text"
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                      placeholder="Məs: Bakı Dövlət Universiteti, İqtisadiyyat"
                      className="w-full px-4 py-2.5 text-sm rounded-md bg-white border border-[#064E3B]/20 text-[#14241E] focus:outline-none focus:border-[#08745A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="vol-area" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                      Maraqlı olduğunuz könüllülük istiqaməti
                    </label>
                    <select
                      id="vol-area"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm rounded-md bg-white border border-[#064E3B]/20 text-[#14241E] focus:outline-none focus:border-[#08745A]"
                    >
                      {VOLUNTEER_INFO.areas.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="vol-motivation" className="block text-xs font-semibold text-[#064E3B] mb-1.5">
                      Qısa motivasiya qeydi *
                    </label>
                    <textarea
                      id="vol-motivation"
                      rows={4}
                      required
                      value={motivation}
                      onChange={(e) => setMotivation(e.target.value)}
                      placeholder="Nə üçün könüllü olmaq istəyirsiniz və hansı bacarıqlarınızı paylaşa bilərsiniz?"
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
                    Müraciəti göndər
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
