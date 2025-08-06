import React from 'react'
import Details from '../components/edufurn/Details'
import Landing from '../components/edufurn/Landing'
import { useEffect } from 'react';
import SEO from '../components/SEO/SEO';

export default function Edufurn() {
  useEffect(() => {
    window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  }, []);
  return (
    <div>
    <SEO title={"School Furnitures"} />
      <Landing />
      <Details />
    </div>
  )
}
