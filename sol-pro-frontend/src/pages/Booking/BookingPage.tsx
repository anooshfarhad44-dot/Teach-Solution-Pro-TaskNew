import React from 'react'
import TopBar from '../../components/shared/TopBar'
import Navbar from '../../components/shared/Navbar'
import Hero from '../../components/shared/Hero'
import Footer from '../../components/shared/footer'
import AppointmentSection from '../../components/appointments/appointmentSection'
import RoomsSection from '../../components/rooms/roomSection'


function BookingPage() {
  return (
    <div>
      <TopBar/>
      <Navbar/>
      <Hero title="Booking" breadcrumb="Booking" />
      <AppointmentSection/>
      <RoomsSection/>
      <Footer/>
    </div>
  )
}

export default BookingPage
