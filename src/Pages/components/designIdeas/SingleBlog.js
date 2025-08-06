import React, { useEffect, useState } from 'react';
import { Container } from '@mui/material';
import Touch from '../../components/commercial/Touch';
import Footer from '../../components/Footer';
import subs from "../../../assets/image/bg/living.webp";
import { useParams } from "react-router-dom"
import { GetBlogByIDAPIHandler } from '../../../API/APIS';
import minilogo from "../../../assets/image/Logo/mini_royal_logo.webp";
import ReactLoading from 'react-loading';
import SEO from '../SEO/SEO';


export default function SingleBlog() {
    const [blogData,setBlogData] = useState('')
  let { blogmetadata } = useParams();
  const GetBlogData = async (blogmetadata)=>{
      let response =  await GetBlogByIDAPIHandler (blogmetadata);
    //   console.log("response",response);
      setBlogData(response.data[0]);
  }
  useEffect(()=>{
      GetBlogData(blogmetadata)
  },[])
  
//   const data = GetBlogData( blogmetadata);
  
  useEffect(()=>{
    window.scrollTo({
      top: 0,
      behavior: 'smooth' 
    });
  },[])
//   console.log("blogdata",blogData);

const PointsHandler = (paragraph)=>{
  // console.log("point convert habler",paragraph);
  const points = paragraph?.split('\n\n');
  return points;
}

  return (
    <>

    {
       blogData ?
    
      <Container>
      <SEO title={blogData?.mainContent1?.title} />

      <div className='grid grid-cols-1 md:grid-cols-2 gap-5  items-start py-[20px]' >
            <img src={blogData.mainContent1.imageurl[0].URL}  className=" md:order-1 m-auto" />
            <div>
            <div className="title-container" >
                <div className="gold-line"></div>
                <h1 className="title text-xl md:text-2xl lg:text-4xl  text-justify gilroyBold text-r-tvoi">{blogData.mainContent1.title}</h1>
            </div>
            <div style={{marginTop: "0px"}}>
              {
                 PointsHandler(blogData.mainContent1.paragraph)?.map((item,index)=><h2 className='gilroyMedium text-sm sm:text-xl text-justify pr-4' style={{lineHeight: "30px"}}>{item}</h2>)
              }
            </div>
            </div>
        </div>
        {
          blogData?.SubSectionData?.slice(0,2)?.map(blog=>
         <div className='mb-10'>
          <h2 className="title text-xl md:text-2xl lg:text-4xl  text-justify gilroyBold text-r-tvoi">{blog.title}</h2>
          {
              PointsHandler(blog.paragraph)?.map((item,index)=><div className='gilroyMedium text-sm sm:text-xl text-justify' style={{marginTop: "30px", lineHeight: "30px"}}>
              {item}
             </div>)
              }
         </div>)
        }
        
       
        <div className='grid grid-cols-1  md:grid-cols-2 gap-5 items-start mb-6 '>
            <img src={blogData.mainContent2.imageurl[0].URL} className="max-h-70vh md:order-0 m-auto " />
         <div>
         <h2 className="title text-xl md:text-2xl mt-3 lg:text-4xl  text-justify gilroyBold text-r-tvoi">{blogData.mainContent2.title}</h2>
              {
              PointsHandler(blogData.mainContent2.paragraph)?.map((item,index)=><div className='gilroyMedium text-sm sm:text-xl text-justify' style={{marginTop: "30px", lineHeight: "30px"}}>
              {item}
             </div>)
              }
         
         </div>
        </div>
        {
          blogData?.SubSectionData.slice(2,)?.map(blog=>
         <div className='mb-10'>
          <h2 className="title text-xl md:text-2xl lg:text-4xl  text-justify gilroyBold text-r-tvoi">{blog.title}</h2>
          {
              PointsHandler(blog.paragraph)?.map((item,index)=><div className='gilroyMedium text-sm sm:text-xl text-justify' style={{marginTop: "30px", lineHeight: "30px"}}>
              {item}
             </div>)
              }
         </div>)
        }
        {/* <Touch image={subs} /> */}
        
      </Container>
      :
      <Container style={{width:"100%"}}>
         <div className="flex w-[100%]  items-center justify-center h-[80vh] lg:text-[50px] text-[30px] font-bold ">
         <div className='flex items-center justify-center  fixed left-0 bottom-0 top-0 flex-col right-0 m-auto z-50 '>
            <img src={minilogo} className='animate-bounce h-[60px] w-[60px]   '/>
            <ReactLoading type="cylon" color={"brown"}  />
        </div>
         </div>
      </Container>
     }
      <Footer />        
    </>
  )
}
