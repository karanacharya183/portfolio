import { useState, useRef, useEffect, FormEvent } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const SERVICE_TYPES = ['Canvas Painting', 'Mural', 'Workshop', 'Brand Collaboration', 'Other'];

export default function Commission() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section
      id="commission"
      ref={sectionRef}
      className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #080604 0%, #100b04 50%, #080604 100%)',
      }}
    >
      {/* Background art overlay */}
      <div
        className="absolute inset-0 opacity-8"
        style={{
          backgroundImage: `url(https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1920)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'overlay',
          opacity: 0.06,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(196,127,24,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="flex items-center gap-4 mb-4 justify-center">
            <span className="w-12 h-px bg-[#c47f18]/40" />
            <span className="font-raleway text-xs text-[#c47f18] tracking-[0.35em] uppercase reveal">Commission</span>
            <span className="w-12 h-px bg-[#c47f18]/40" />
          </div>
          <h2 className="reveal font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5ead8] mb-3 sm:mb-4">
            Commission a Sacred Artwork
          </h2>
          <p className="reveal font-raleway font-light text-[#8b7050] max-w-lg mx-auto text-sm sm:text-base px-2">
            Begin your journey toward owning a timeless piece of mythological art.
            Share your vision and Karan Acharya will bring it to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left — info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { label: 'Response Time', value: 'Within 24 hours' },
              { label: 'Booking Lead Time', value: '2–4 weeks' },
              { label: 'Canvas Pricing', value: 'Starts ₹8,000+' },
              { label: 'Mural Pricing', value: 'Custom quote' },
              { label: 'Workshop Slots', value: 'Limited per batch' },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="reveal flex items-start gap-4 pb-5"
                style={{ borderBottom: '1px solid rgba(196,127,24,0.12)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#c47f18] mt-2 flex-shrink-0" />
                <div>
                  <div className="font-raleway text-xs text-[#8b7050] tracking-wider uppercase mb-0.5">{label}</div>
                  <div className="font-cinzel text-sm text-[#f5ead8]">{value}</div>
                </div>
              </div>
            ))}

            <div className="reveal pt-2">
              <p className="font-raleway font-light text-[#8b7050] text-sm leading-relaxed">
                All artworks come with a signed certificate of authenticity and detailed care instructions.
              </p>
            </div>
          </div>

          {/* Right — form */}
          <div
            className="reveal lg:col-span-3 p-5 sm:p-8"
            style={{
              background: 'rgba(16,10,4,0.8)',
              border: '1px solid rgba(196,127,24,0.25)',
            }}
          >
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle size={48} className="text-[#c47f18] mx-auto mb-4" />
                <h3 className="font-cinzel text-2xl text-[#f5ead8] mb-3">Message Received</h3>
                <p className="font-raleway font-light text-[#8b7050] text-sm">
                  Thank you for reaching out. Karan Acharya will personally respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-raleway text-xs tracking-widest text-[#8b7050] uppercase mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 font-raleway text-sm text-[#f5ead8] bg-transparent outline-none transition-colors"
                      style={{ border: '1px solid rgba(196,127,24,0.25)' }}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(196,127,24,0.7)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(196,127,24,0.25)')}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block font-raleway text-xs tracking-widest text-[#8b7050] uppercase mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 font-raleway text-sm text-[#f5ead8] bg-transparent outline-none transition-colors"
                      style={{ border: '1px solid rgba(196,127,24,0.25)' }}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(196,127,24,0.7)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(196,127,24,0.25)')}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-raleway text-xs tracking-widest text-[#8b7050] uppercase mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 font-raleway text-sm text-[#f5ead8] bg-transparent outline-none transition-colors"
                      style={{ border: '1px solid rgba(196,127,24,0.25)' }}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(196,127,24,0.7)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(196,127,24,0.25)')}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="block font-raleway text-xs tracking-widest text-[#8b7050] uppercase mb-2">
                      Service *
                    </label>
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 font-raleway text-sm text-[#f5ead8] bg-[#100a04] outline-none transition-colors"
                      style={{ border: '1px solid rgba(196,127,24,0.25)' }}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(196,127,24,0.7)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(196,127,24,0.25)')}
                    >
                      <option value="">Select service</option>
                      {SERVICE_TYPES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-raleway text-xs tracking-widest text-[#8b7050] uppercase mb-2">
                    Your Vision *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 font-raleway text-sm text-[#f5ead8] bg-transparent outline-none resize-none transition-colors"
                    style={{ border: '1px solid rgba(196,127,24,0.25)' }}
                    onFocus={(e) => (e.target.style.borderColor = 'rgba(196,127,24,0.7)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(196,127,24,0.25)')}
                    placeholder="Describe the artwork you envision — deity, size, colors, purpose..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 flex items-center justify-center gap-3 font-raleway text-sm tracking-[0.2em] uppercase text-[#080604] transition-all duration-300 disabled:opacity-70"
                  style={{ background: 'linear-gradient(135deg, #e09c28, #c47f18)' }}
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-[#080604]/40 border-t-[#080604] rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={15} />
                      Send Commission Request
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
