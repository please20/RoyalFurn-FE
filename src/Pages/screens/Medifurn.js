import React, { useEffect } from 'react'
import Landing from '../components/medifurn/Landing'
import Details from '../components/medifurn/Details'
import SEO from '../components/SEO/SEO';

export default function Medifurn() {
  useEffect(() => {
    window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  }, []);
  return (
    <div>
      <SEO title={"Hospital"} />
      <Landing />
      <Details />
    </div>
  )
}
