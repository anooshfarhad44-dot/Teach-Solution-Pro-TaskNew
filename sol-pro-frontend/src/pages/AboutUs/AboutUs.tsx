import React from 'react';
import TopBar from '../../components/shared/TopBar';
import Navbar from '../../components/shared/Navbar';
import Hero from '../../components/shared/Hero';
import ActivitySection from '../../components/activitySection';
import CountSection from '../../components/countSection';
import SkillSection from '../../components/skillSection';
import VideoSection from '../../components/videoSection';
import StaffSection from '../../components/staffSection';
import GlobalClientSection from '../../components/globalClientSection';
import Footer from '../../components/shared/footer';


function AboutUs() {
  return (
    <div>
      <TopBar/>
      <Navbar/>
      <Hero title="About Us" breadcrumb="About Us" />
      <ActivitySection/>
      <CountSection/>
      <SkillSection/>
      <VideoSection/>
      <StaffSection/>
      <GlobalClientSection/>
      <Footer/>
    </div>
  )
}

export default AboutUs
