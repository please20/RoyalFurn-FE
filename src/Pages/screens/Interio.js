import React, { useEffect } from 'react'
import Landing from '../components/interio/Landing'
import Details from '../components/interio/Details'
import { Button } from 'bootstrap'
import SEO from '../components/SEO/SEO';

export default function Interio() {
  useEffect(() => {
    window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  }, []);
  return (
    <>
        <SEO title={"Home Interiors "} />         
        <Landing />
        <Details />
    </>
  )
}
