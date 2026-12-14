import React, { useEffect, useState } from "react";
import AppointmentCard from "@/src/components/seeds/AppointmentCard.jsx";
import AppwriteTablesDB from "@/src/Appwrite/TableDB.services";
import { APPWRITE_USERPROFILES_TABLE_ID } from "@/src/Utils/Appwrite/constants";
import { Query } from "appwrite";
import { Skeleton } from "@/components/ui/skeleton";

import { AnimatePresence, motion } from "framer-motion";
import DoctorCard from "@/src/components/DoctorCard";

const BookDoctor = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const appwriteTablesDb = new AppwriteTablesDB();

    async function fetchDoctors() {
      try {
        const res = await appwriteTablesDb.listRows(
          APPWRITE_USERPROFILES_TABLE_ID,
          [Query.equal("role", "AGRI_EXPERT")]
        );
        if (!cancelled) {
          setDoctors(res.rows || []);
        }
      } catch (error) {
        console.error("Failed to fetch doctors", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchDoctors();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="p-2 sm:p-6 space-y-8 relative">
      {loading ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border bg-white p-4 shadow-sm space-y-4"
            >
              <Skeleton className="h-32 w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />

              <div className="flex gap-3 pt-2">
                <Skeleton className="h-9 w-full rounded-md" />
                <Skeleton className="h-9 w-full rounded-md" />
              </div>
            </div>
          ))}
        </section>
      ) : doctors.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          No agricultural experts available right now.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.$id || doctor.userId}
              doctor={doctor}
              onBook={() => setSelectedDoctor(doctor)}
            />
          ))}
        </div>
      )}

      {/* Animated Booking Popup */}
      <AnimatePresence>
        {selectedDoctor && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 bg-black/40 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDoctor(null)}
            />

            <motion.div
              key="modal"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl p-4 sm:p-6 relative max-h-[90vh] overflow-y-auto">
                <button
                  aria-label="Close modal"
                  onClick={() => setSelectedDoctor(null)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-black text-lg font-semibold"
                >
                  ✕
                </button>

                <AppointmentCard
                  doctorId={selectedDoctor.userId}
                  doctorName={selectedDoctor.fullName}
                  onClose={() => setSelectedDoctor(null)}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookDoctor;
