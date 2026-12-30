"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, MapPin, Phone, Smartphone } from "lucide-react";

interface Clinic {
  id: "makati" | "bgc";
  name: string;
  shortName: string;
  address: string;
  landline: string;
  landlineHref: string;
  mobile: string;
  mobileHref: string;
  mapEmbedSrc: string;
  mapExternalUrl: string;
}

const clinics: Clinic[] = [
  {
    id: "makati",
    name: "Ferraren Dental Clinic Makati",
    shortName: "Makati Branch",
    address: "2nd Floor, Cedar Executive Building, A. Arnaiz Avenue, Makati City",
    landline: "(02) 8833 8627",
    landlineHref: "tel:+63288338627",
    mobile: "0977 292 2003",
    mobileHref: "tel:+639772922003",
    mapEmbedSrc:
      "https://maps.google.com/maps?q=Ferraren%20Dental%20Clinic%20Greenbelt%20Makati%20Dental%20Cedar%20Executive%20Building%20Arnaiz%20Ave%20Makati&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=Ferraren+Dental+Clinic+Cedar+Executive+Building+Arnaiz+Ave+Makati+City",
  },
  {
    id: "bgc",
    name: "Ferraren Dental Clinic BGC",
    shortName: "BGC Branch",
    address: "Avida Cityflex Soho Room 311, 7th Ave Lane T, Bonifacio Global City",
    landline: "(02) 7720 9555",
    landlineHref: "tel:+63277209555",
    mobile: "0915 640 5302",
    mobileHref: "tel:+639156405302",
    mapEmbedSrc:
      "https://maps.google.com/maps?q=Avida%20Cityflex%20Soho%207th%20Ave%20Lane%20T%20Bonifacio%20Global%20City&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=Avida+Cityflex+Soho+7th+Ave+Lane+T+Bonifacio+Global+City",
  },
];

const timeSlots = [
  "Morning (9:00 AM - 12:00 PM)",
  "Early Afternoon (1:00 PM - 3:30 PM)",
  "Late Afternoon (3:30 PM - 6:00 PM)",
];

export default function BookingSection({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  const [selectedId, setSelectedId] = useState<Clinic["id"]>("makati");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [date, setDate] = useState("");
  const [remarks, setRemarks] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedClinic =
    clinics.find((clinic) => clinic.id === selectedId) ?? clinics[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setMobile("");
    setTimeSlot("");
    setDate("");
    setRemarks("");
    setSubmitted(false);
  };

  return (
    <section
      id="clinics"
      className="border-b border-zinc-200/70 bg-[#f7f8f7] py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        {showHeader && (
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[600px]">
              <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
                <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
                Clinics &amp; Appointments
              </p>
              <h2 className="mt-4 text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[40px]">
                Select from our Clinics and Book an Appointment
              </h2>
            </div>

            <p className="max-w-[440px] text-[15.5px] leading-[1.7] text-zinc-600">
              We provide the best, affordable, and painless treatment plan for
              you. Choose your preferred branch below.
            </p>
          </div>
        )}

        {/* Clinic Selector Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {clinics.map((clinic) => {
            const isSelected = clinic.id === selectedId;
            return (
              <div
                key={clinic.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setSelectedId(clinic.id);
                  setSubmitted(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(clinic.id);
                    setSubmitted(false);
                  }
                }}
                aria-pressed={isSelected}
                className={`cursor-pointer rounded-xl bg-white p-7 transition-colors sm:p-8 ${
                  isSelected
                    ? "border-2 border-[#14432a]"
                    : "border border-zinc-200 hover:border-zinc-300"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11.5px] font-semibold tracking-[0.1em] text-[#1d6f42] uppercase">
                      {clinic.shortName}
                    </p>
                    <h3 className="mt-1.5 text-[20px] font-bold tracking-[-0.01em] text-[#14171a]">
                      {clinic.name}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-[12px] font-semibold ${
                      isSelected
                        ? "bg-[#14432a] text-white"
                        : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                    {isSelected ? "Selected" : "Select"}
                  </span>
                </div>

                <p className="mt-3 flex items-start gap-2 text-[14.5px] leading-[1.6] text-zinc-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d6f42]" />
                  <span>{clinic.address}</span>
                </p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-zinc-100 pt-4 text-[14px] font-medium text-zinc-700">
                  <a
                    href={clinic.landlineHref}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#1d6f42]"
                  >
                    <Phone className="h-4 w-4 text-[#1d6f42]" />
                    {clinic.landline}
                  </a>
                  <a
                    href={clinic.mobileHref}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#1d6f42]"
                  >
                    <Smartphone className="h-4 w-4 text-[#1d6f42]" />
                    {clinic.mobile}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Booking Form + Live Google Map */}
        <div
          id="book"
          className="mt-8 grid scroll-mt-24 grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Appointment Form */}
          <div className="rounded-xl border border-zinc-200 bg-white p-7 sm:p-8 lg:col-span-5">
            <p className="text-[12px] font-semibold tracking-[0.1em] text-[#1d6f42] uppercase">
              Selected Clinic
            </p>
            <h3 className="mt-1.5 text-[22px] font-bold tracking-[-0.01em] text-[#14171a]">
              {selectedClinic.name}
            </h3>
            <p className="mt-1 text-[14px] text-zinc-500">
              Fill out the form below and our front desk will confirm your slot.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-lg border border-[#1d6f42]/25 bg-[#f2f7f4] p-6">
                <p className="text-[16px] font-bold text-[#14432a]">
                  Appointment Request Received
                </p>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-zinc-700">
                  Thank you, <strong className="font-semibold">{name}</strong>.
                  We have received your request for{" "}
                  <strong className="font-semibold">
                    {selectedClinic.name}
                  </strong>{" "}
                  on <strong className="font-semibold">{date}</strong> ({timeSlot}
                  ). Our staff will reach out to{" "}
                  <strong className="font-semibold">{mobile}</strong> shortly to
                  confirm.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 inline-flex cursor-pointer items-center rounded-lg bg-[#14432a] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1d6f42]"
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[13.5px] font-semibold text-[#14171a]"
                  >
                    Your Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-[14.5px] text-[#14171a] placeholder:text-zinc-400 focus:border-[#1d6f42] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-mobile"
                    className="block text-[13.5px] font-semibold text-[#14171a]"
                  >
                    Mobile No. <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="09XX XXX XXXX"
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-[14.5px] text-[#14171a] placeholder:text-zinc-400 focus:border-[#1d6f42] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-[13.5px] font-semibold text-[#14171a]"
                    >
                      Preferred Time <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="booking-time"
                      required
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-3 text-[14.5px] text-[#14171a] focus:border-[#1d6f42] focus:outline-none"
                    >
                      <option value="" disabled>
                        Select time
                      </option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-[13.5px] font-semibold text-[#14171a]"
                    >
                      Preferred Date <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-3 text-[14.5px] text-[#14171a] focus:border-[#1d6f42] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-remarks"
                    className="block text-[13.5px] font-semibold text-[#14171a]"
                  >
                    Remarks
                  </label>
                  <textarea
                    id="booking-remarks"
                    rows={3}
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Service needed or any dental concerns (optional)"
                    className="mt-1.5 w-full resize-none rounded-lg border border-zinc-300 bg-white px-4 py-3 text-[14.5px] text-[#14171a] placeholder:text-zinc-400 focus:border-[#1d6f42] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-lg bg-[#14432a] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1d6f42]"
                >
                  Book Appointment
                </button>
              </form>
            )}
          </div>

          {/* Interactive Google Map */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white lg:col-span-7">
            <div className="relative min-h-[360px] flex-1 bg-zinc-100 lg:min-h-[460px]">
              <iframe
                key={selectedClinic.id}
                src={selectedClinic.mapEmbedSrc}
                title={`Map of ${selectedClinic.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 px-6 py-4">
              <p className="text-[13.5px] font-medium text-zinc-600">
                {selectedClinic.address}
              </p>
              <a
                href={selectedClinic.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-[13.5px] font-semibold text-[#1d6f42] transition-colors hover:text-[#14432a]"
              >
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
