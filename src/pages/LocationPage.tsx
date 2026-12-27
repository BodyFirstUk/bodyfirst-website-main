import { Link, Navigate, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import { findLocationBySlug } from "../data/locationsData";
import { servicesData } from "../data/servicesData";
import { treatmentCategories } from "../data/whatWeTreatData";

const BOOKING_URL = "https://app.theclinicportal.com/?Email=info@bodyfirst.uk#login";

const LocationPage = () => {
  const { slug } = useParams();
  const location = slug ? findLocationBySlug(slug) : undefined;

  if (!location) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title={location.seoTitle}
        description={location.seoDescription}
        canonical={`https://bodyfirst.uk/locations/${location.slug}`}
      />

      {/* Hero */}
      <section className="relative py-24 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 opacity-90" />
        <div className="container relative z-10 px-4 text-center">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-teal-400/20 border border-teal-400/30 text-teal-300 font-bold tracking-[0.2em] uppercase text-xs">
            Serving {location.name}
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
            Physiotherapy in {location.name}
          </h1>
          <p className="text-lg text-teal-50/90 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Expert, HCPC-registered physiotherapy a short trip from {location.name}, at our
            Hampton Hill clinic — 38 High Street, TW12 1PD.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-teal-500 text-white rounded-full font-bold hover:bg-teal-400 transition-all"
            >
              Book Now — From £65
            </a>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white/10 border border-white/20 text-white rounded-full font-bold hover:bg-white/20 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20">
        <div className="container px-4 max-w-3xl mx-auto">
          {location.intro.map((para, i) => (
            <p key={i} className="text-lg text-slate-600 leading-relaxed mb-6">
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white/60">
        <div className="container px-4">
          <h2 className="text-3xl font-black text-slate-900 text-center mb-10">
            Treatments Available Near {location.name}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {servicesData.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="p-6 bg-white rounded-3xl border border-slate-100 hover:shadow-lg transition-all"
              >
                <h3 className="font-bold text-slate-900 mb-2">{s.name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="py-16">
        <div className="container px-4 text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-10">Conditions We Treat</h2>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {treatmentCategories.map((c) => (
              <Link
                key={c.slug}
                to={`/what-we-treat/${c.slug}`}
                className="px-5 py-2 rounded-full bg-teal-50 border border-teal-100 text-teal-800 text-sm font-medium hover:bg-teal-100 transition-all"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visit us */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container px-4 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-6">Getting Here From {location.name}</h2>
          <p className="text-slate-300 leading-relaxed mb-8">{location.travelNote}</p>
          <div className="grid sm:grid-cols-3 gap-6 text-left">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
              <h3 className="font-bold mb-2">Visit Us</h3>
              <p className="text-sm text-slate-300">
                38 High Street, Hampton Hill,
                <br />
                London TW12 1PD
              </p>
            </div>
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
              <h3 className="font-bold mb-2">Opening Hours</h3>
              <p className="text-sm text-slate-300">
                Mon–Fri: 9am–8pm
                <br />
                Saturday: Closed
                <br />
                Sunday: 11am–8pm
              </p>
            </div>
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
              <h3 className="font-bold mb-2">Contact</h3>
              <p className="text-sm text-slate-300">
                020 3818 1238
                <br />
                info@bodyfirst.uk
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-8">
            Also serving: {location.nearbyAreas.join(" · ")}
          </p>
        </div>
      </section>
    </div>
  );
};

export default LocationPage;
