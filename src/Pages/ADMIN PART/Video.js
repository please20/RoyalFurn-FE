// Firebase-integrated Admin Video Page (Video.js)
import React, { useEffect, useState } from 'react';
import { Admin } from './Admin';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import YoutubePlayer from 'react-youtube-player';
import Button from '@mui/material/Button';
import FrontPage from '../components/commercial/FrontPage';
import { LiaCertificateSolid } from 'react-icons/lia';
import { CardActions } from '@mui/material';
import Popup from './Popup';
import { IoMdAdd } from 'react-icons/io';
import VideoCreator from "./VideoCreator";
import { getAllVideos, deleteVideo } from "../../API/firebaseVideoAPI"; // ✅ new Firebase functions

const Video = () => {
  const [isCreate, setIsCreate] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [Videos, setVideos] = useState([]);
  const [deletedata, setDeleteData] = useState('');
  const [isDeletePopup, setIsDeletePopup] = useState(false);

  const GetAllVideos = async () => {
    setLoading(true);
    const res = await getAllVideos();
    if (res.success) setVideos(res.data);
    setLoading(false);
  };

  useEffect(() => {
    GetAllVideos();
  }, []);

  const DeleteHandler = async (id) => {
  console.log("Deleting video with ID:", id); // <--- check this
  const response = await deleteVideo(id);
  console.log("Delete response:", response);
  GetAllVideos();
};

  return (
    <div className='fixed top-0 bottom-0 left-0 right-0 bg-white z-50'>
      <Admin />
      {loading && <FrontPage />}
      {isDeletePopup && <Popup handleModel={(action) => {
        if (action === true) DeleteHandler(deletedata);
        setIsDeletePopup(false);
      }} isDelete={true} />}

      {isCreate && <VideoCreator Datahandler={GetAllVideos} iscreate openHandler={() => setIsCreate(false)} />}
      {isEdit && <VideoCreator Datahandler={GetAllVideos} isedit editdata={editData} openHandler={() => setIsEdit(false)} />}

      <div className='lg:ml-[300px]'>
        <div className='relative h-[20px] mt-10 mb-20'>
          <button
            className='fixed bottom-14 right-10 text-2xl text-white font-bold rounded-lg flex items-center gap-1 z-50'
            onClick={() => setIsCreate(true)}
            style={{ zIndex: 1000 }}
          >
            <Button variant="contained">
              <IoMdAdd />&nbsp; Create
            </Button>
          </button>
        </div>

        <div className='grid grid-cols-12 gap-[10px] overflow-y-scroll h-[80vh] pb-20'>
          {Videos.map(item => (
            <div key={item._id} className='col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4'>
              <Card style={{ boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px" }} className='m-auto' sx={{ maxWidth: 345 }}>
                <CardMedia sx={{ height: 240 }}>
                  <YoutubePlayer
                    videoId={item.YoutubeVideoID}
                    playbackState='unstarted'
                    height='100%'
                    width='100%'
                    configuration={{ showinfo: 1, controls: 1 }}
                  />
                </CardMedia>
                <CardContent>
                  <Typography gutterBottom variant="h5" component="div">
                    <span className='flex items-center gap-2'>
                      <LiaCertificateSolid />{item.Category}
                    </span>
                  </Typography>
                  <Typography gutterBottom variant="h7" component="div">
                    <span className='text-r-tvoi gilroyBold'>{item.YoutubeVideoTitle}</span>
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button size="small" color="warning" onClick={() => { setIsDeletePopup(true); setDeleteData(item._id); }}>Delete</Button>
                  <Button size="small" color="primary" onClick={() => { setEditData(item); setIsEdit(true); }}>Edit</Button>
                </CardActions>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Video;
