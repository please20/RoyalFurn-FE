import React,{useEffect} from 'react'
import Landing from '../components/mag/Landing'
import Bottom from '../components/Bottom'
import Footer from '../components/Footer'
import SEO from '../components/SEO/SEO'

export default function Magazine() {
 
  useEffect(()=>{
    window.scrollTo({
      top: 0,
      behavior: 'smooth' 
    });
  },[])

  return (
    <div>
      <SEO title={"Magazine "} />           
      <Landing />
      <Bottom />
      <Footer />
    </div>
  )
}
