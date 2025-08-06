import React from 'react';
import { Helmet } from 'react-helmet';
import Background1 from '../../../assets/image/bg/aboutbg.webp'

function SEO({ title ,description , image }) {

//    console.log("title",title,description,image)

  return (
    
      <Helmet>
        <title>{`${title} | Royal Furniture | Premium Furniture in Madurai & Coimbatore`}</title>
        {/* <meta name="description" content={description} /> */}
        <meta property="og:title" content={`${title} | Royal Furnitures`} />
        {/* <meta property="og:description" content={`${description} | Sun wet Grinders` } /> */}
        <meta property="og:image" content={`https://royalfurn.in${Background1}`} />
      </Helmet>
      
  );
}

export default SEO;
