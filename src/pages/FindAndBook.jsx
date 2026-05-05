import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Search,
  Zap,
  CheckCircle2,
  Clock3,
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

/* FIX LEAFLET */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

/* DATA */
const stationsData = [
  {
    id: 1,
    name: "ChargePoint Hub",
    city: "Bangalore",
    lat: 12.9716,
    lng: 77.5946,
  },
  {
    id: 2,
    name: "EV Plug Station",
    city: "Hyderabad",
    lat: 17.385,
    lng: 78.4867,
  },
];

const slots = [
  { time: "08:00 AM", available: true },
  { time: "09:30 AM", available: false },
  { time: "11:00 AM", available: true },
  { time: "12:30 PM", available: true },
  { time: "02:00 PM", available: false },
  { time: "03:30 PM", available: true },
];

const FindAndBook = () => {
  const [search, setSearch] = useState("");
  const [selectedStation, setSelectedStation] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookingDone, setBookingDone] = useState(false);

  const filteredStations = stationsData.filter((s) =>
    s.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleBooking = () => {
    if (!selectedStation || !selectedSlot) {
      return alert("Select station & slot");
    }
    setBookingDone(true);
  };

  return (
    <div className="min-h-screen pt-24 px-6 bg-gradient-to-br from-green-50 via-white to-green-100">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold">
            Find & Book Charging ⚡
          </h1>
         <p className="text-gray-500 mt-3">
  Discover real-time charging availability and reserve your slot instantly ⚡
</p>
        </div>

        {/* SEARCH */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="bg-white rounded-2xl p-4 flex gap-3 shadow">
            <Search />
            <input
              type="text"
              placeholder="Search city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none"
            />
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* LEFT: STATIONS */}
          <div className="space-y-5">
            {filteredStations.map((station) => (
              <div
                key={station.id}
                onClick={() => {
                  setSelectedStation(station);
                  setSelectedSlot("");
                  setBookingDone(false);
                }}
                className={`p-6 rounded-2xl cursor-pointer transition ${
                  selectedStation?.id === station.id
                    ? "bg-green-500 text-white"
                    : "bg-white shadow"
                }`}
              >
                <h2 className="text-xl font-bold">
                  {station.name}
                </h2>
                <p className="flex items-center gap-2 mt-2">
                  <MapPin size={16} />
                  {station.city}
                </p>
              </div>
            ))}
          </div>

          {/* RIGHT: MAP */}
          <div className="h-[400px] rounded-2xl overflow-hidden shadow">
            <MapContainer
              center={[17.385, 78.4867]}
              zoom={5}
              className="h-full w-full"
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

              {filteredStations.map((s) => (
                <Marker key={s.id} position={[s.lat, s.lng]}>
                  <Popup>{s.name}</Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>

        {/* SLOT BOOKING */}
        {selectedStation && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 bg-white p-8 rounded-3xl shadow-xl"
          >
            <h2 className="text-3xl font-bold mb-6">
              Select Slot - {selectedStation.name}
            </h2>

            {/* SLOT GRID */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">

              {slots.map((slot) => (
                <button
                  key={slot.time}
                  disabled={!slot.available}
                  onClick={() => setSelectedSlot(slot.time)}
                  className={`p-5 rounded-2xl border font-semibold transition-all ${
                    !slot.available
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : selectedSlot === slot.time
                      ? "bg-green-500 text-white scale-105 shadow-lg"
                      : "bg-white hover:bg-green-50"
                  }`}
                >
                  <Clock3 className="mx-auto mb-2" />
                  {slot.time}

                  {!slot.available && (
                    <p className="text-xs mt-1">Booked</p>
                  )}
                </button>
              ))}

            </div>

            {/* SUMMARY */}
            {selectedSlot && (
              <div className="mt-10 p-6 rounded-2xl bg-green-50 flex justify-between items-center">

                <div>
                  <p className="text-gray-500">Selected Slot</p>
                  <h3 className="text-xl font-bold">
                    {selectedSlot}
                  </h3>
                </div>

                <div>
                  <p className="text-gray-500">Price</p>
                  <h3 className="text-xl font-bold text-green-600">
                    ₹420
                  </h3>
                </div>

              </div>
            )}

            {/* BUTTON */}
            <button
              onClick={handleBooking}
              className="mt-8 w-full bg-green-500 text-white py-4 rounded-xl font-bold hover:bg-green-600 transition"
            >
              Confirm Booking
            </button>

            {/* SUCCESS */}
            {bookingDone && (
              <div className="mt-6 text-green-600 font-bold flex items-center gap-2 justify-center">
                <CheckCircle2 />
                Booking Confirmed!
              </div>
            )}
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default FindAndBook;