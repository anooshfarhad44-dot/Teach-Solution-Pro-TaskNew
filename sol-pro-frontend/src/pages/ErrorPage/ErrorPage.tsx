import React from 'react'
import ErrorComponent from '../../components/errorComponent'
import TopBar from '../../components/shared/TopBar'
import Navbar from '../../components/shared/Navbar'
import Hero from '../../components/shared/Hero'
import Footer from '../../components/shared/footer'

function ErrorPage() {
  return (
    <div>
      <TopBar/>
      <Navbar/>
      <Hero title="404 Error" breadcrumb="404 Error" />
      <ErrorComponent/>
      <Footer/>
    </div>
  )
}

export default ErrorPage
