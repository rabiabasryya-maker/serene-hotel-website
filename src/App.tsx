/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AmenitiesSection } from './components/AmenitiesSection';
import { BookingBar, type BookingSearchCriteria } from './components/BookingBar';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FeatureStrip } from './components/FeatureStrip';
import { FooterCta } from './components/FooterCta';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MyStaysDrawer } from './components/MyStaysDrawer';
import { Navbar } from './components/Navbar';
import { RoomDetailsModal } from './components/RoomDetailsModal';
import { RoomsSection } from './components/RoomsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { VideoPreviewModal } from './components/VideoPreviewModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ROOMS, type RoomCategory } from './data/hotelData';
import {
  subscribeUserBookings,
  type SavedBookingRecord,
} from './lib/firebase';

function getDefaultDates(): BookingSearchCriteria {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const checkOutDate = new Date(tomorrow);
  checkOutDate.setDate(checkOutDate.getDate() + 2);

  return {
    checkIn: tomorrow.toISOString().split('T')[0],
    checkOut: checkOutDate.toISOString().split('T')[0],
    guests: 2,
    roomsCount: 1,
  };
}

function SereneHotelExperience() {
  const { user } = useAuth();
  const initialDates = useMemo(() => getDefaultDates(), []);
  const [searchCriteria, setSearchCriteria] =
    useState<BookingSearchCriteria>(initialDates);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedBookingRoom, setSelectedBookingRoom] =
    useState<RoomCategory | null>(null);
  const [detailRoom, setDetailRoom] = useState<RoomCategory | null>(null);
  const [myStaysOpen, setMyStaysOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [savedBookings, setSavedBookings] = useState<SavedBookingRecord[]>([]);

  useEffect(() => {
    if (!user) {
      setSavedBookings([]);
      return;
    }
    const unsub = subscribeUserBookings(user.uid, setSavedBookings);
    return unsub;
  }, [user]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openBookingFlow = (room: RoomCategory | null = null) => {
    setSelectedBookingRoom(room);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F1] text-[#16231D]">
      <Navbar
        onOpenBooking={() => openBookingFlow(null)}
        onOpenMyStays={() => setMyStaysOpen(true)}
        savedBookingsCount={
          savedBookings.filter((b) => b.status === 'demo_request').length
        }
      />

      <main>
        <HeroSection
          onExploreRooms={() => scrollToSection('rooms')}
          onWatchVideo={() => setVideoOpen(true)}
        />

        <BookingBar
          initialCriteria={searchCriteria}
          onCheckAvailability={(criteria) => {
            setSearchCriteria(criteria);
            openBookingFlow(ROOMS[0]);
          }}
          onOpenMyStays={() => setMyStaysOpen(true)}
        />

        <FeatureStrip />

        <RoomsSection
          onSelectRoomDetails={(room) => setDetailRoom(room)}
          onBookRoom={(room) => openBookingFlow(room)}
          onViewAllRooms={() => openBookingFlow(null)}
        />

        <AmenitiesSection onBookStay={() => openBookingFlow(null)} />

        <WhyChooseSection onLearnMore={() => scrollToSection('contact')} />

        <GallerySection />

        <TestimonialsSection />

        <ContactSection />
      </main>

      <FooterCta
        onOpenBooking={() => openBookingFlow(null)}
        onOpenMyStays={() => setMyStaysOpen(true)}
      />

      <BookingModal
        open={bookingModalOpen}
        initialCriteria={searchCriteria}
        initialRoom={selectedBookingRoom}
        onClose={() => setBookingModalOpen(false)}
        onOpenMyStays={() => setMyStaysOpen(true)}
      />

      <RoomDetailsModal
        room={detailRoom}
        onClose={() => setDetailRoom(null)}
        onBookRoom={(room) => openBookingFlow(room)}
      />

      <MyStaysDrawer
        open={myStaysOpen}
        onClose={() => setMyStaysOpen(false)}
        bookings={savedBookings}
        onOpenNewBooking={() => openBookingFlow(null)}
      />

      <VideoPreviewModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        onExploreRooms={() => scrollToSection('rooms')}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <SereneHotelExperience />
      </AuthProvider>
    </ErrorBoundary>
  );
}
