// Firebase-integrated VideoCreator Component
import React, { Fragment, useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import YoutubePlayer from 'react-youtube-player';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import { IoMdClose } from 'react-icons/io';
import Popup from './Popup';
import { getYoutubeIDFromURL, createVideo, updateVideo } from '../../API/firebaseVideoAPI';

export default function VideoCreator({ Datahandler, editdata, iscreate, isedit, openHandler }) {
  const [title, setTitle] = useState(editdata ? editdata.YoutubeVideoTitle : '');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoID, setVideoID] = useState(editdata ? editdata.YoutubeVideoID : '');
  const [category, setCategory] = useState(editdata ? editdata.Category : '');
  const [error, setError] = useState('');
  const [isCreatePopup, setIsCreatePopup] = useState(false);
  const [isEditPopup, setIsEditPopup] = useState(false);

  const handleGetVideo = async () => {
    const id = getYoutubeIDFromURL(videoUrl);
    if (id) {
      setVideoID(id);
    } else {
      setError("Invalid YouTube URL");
      setVideoID('');
    }
  };

  const handleCategoryChange = (e) => setCategory(e.target.value);

  const handleAddVideo = async () => {
    if (title && videoID && category) {
      const res = await createVideo({ YoutubeVideoTitle: title, YoutubeVideoID: videoID, Category: category });
      if (res.success) {
        Datahandler();
        openHandler();
      } else {
        setError(res.message || 'Failed to add video');
      }
    } else {
      setError('Fill the required Field!!!');
    }
  };

  const handleUpdateVideo = async () => {
    if (title && videoID && category) {
      const res = await updateVideo({ id: editdata._id, YoutubeVideoTitle: title, YoutubeVideoID: videoID, Category: category });
      if (res.success) {
        Datahandler();
        openHandler();
      } else {
        setError(res.message || 'Failed to update video');
      }
    } else {
      setError('Fill the required Field!!!');
    }
  };

  return (
    <Fragment>
      {isCreatePopup && <Popup handleModel={(action) => { if (action === true) handleAddVideo(); setIsCreatePopup(false); }} isCreate={true} />}
      {isEditPopup && <Popup handleModel={(action) => { if (action === true) handleUpdateVideo(); setIsEditPopup(false); }} isEdit={true} />}

      <div className='bg-black opacity-30 z-30 fixed w-full top-0 bottom-0 left-0 right-0'></div>
      <div className='h-[90vh] overflow-y-scroll rounded-[20px] top-10 z-30 fixed bottom-10 left-10 right-10' style={{ backgroundColor: "white" }}>
        <Card>
          <div className='relative pt-5'>
            <button className='absolute right-[20px] font-bold text-[30px] text-gray-500' onClick={openHandler}><IoMdClose /></button>
            <div className='flex items-center justify-center text-[20px] font-bold'>{isedit ? "Update" : "Upload"} Video</div>
          </div>

          <CardContent>
            <Grid container spacing={2}>
              {error && <Grid item xs={12}><div className='text-red-600 text-center'>{error}</div></Grid>}

              <Grid item xs={12}>
                <div className='text-[18px] font-bold mb-2 ml-1'>Video Title<sup className='text-[#ff1b1b]'>*</sup></div>
                <TextField fullWidth value={title} onChange={(e) => setTitle(e.target.value)} inputProps={{ maxLength: 90 }} />
              </Grid>

              <Grid item xs={12}>
                <div className='text-[18px] font-bold mb-2 ml-1'>Module Category<sup className='text-[#ff1b1b]'>*</sup></div>
                <select value={category} onChange={handleCategoryChange} className='w-[100%] h-[60px] px-2 border rounded-[10px]'>
                  <option> --Select a Option-- </option>
                  <option>Interio</option>
                  <option>Modular</option>
                  <option>EduFurn</option>
                  <option>MediFurn</option>
                  <option>Shopfit</option>
                </select>
              </Grid>

              <Grid item xs={9}>
                <div className='text-[18px] font-bold mb-2 ml-1'>YouTube Video Link<sup className='text-[#ff1b1b]'>*</sup></div>
                <TextField fullWidth value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} />
              </Grid>

              <Grid item xs={3} textAlign="center" alignSelf="center">
                <Button variant="contained" onClick={handleGetVideo} disabled={!videoUrl}>Get Video</Button>
              </Grid>

              <Grid item xs={12} textAlign="center">
                {iscreate && <Button variant="contained" color="success" onClick={() => setIsCreatePopup(true)} disabled={!videoID || !title || !category}>Add</Button>}
                {isedit && <Button variant="contained" color="success" onClick={() => setIsEditPopup(true)} disabled={!videoID || !title || !category}>Save</Button>}
              </Grid>

              {videoID && <Grid item xs={12} textAlign="center">
                <Card sx={{ maxWidth: 345 }} className='m-auto'>
                  <CardMedia sx={{ height: 240 }}>
                    <YoutubePlayer videoId={videoID} playbackState='unstarted' height='100%' width='100%' configuration={{ showinfo: 1, controls: 1 }} />
                  </CardMedia>
                  <CardContent>
                    <Typography gutterBottom variant="h7"><span className='text-r-tvoi gilroyBold'>{title}</span></Typography>
                  </CardContent>
                </Card>
              </Grid>}
            </Grid>
          </CardContent>
        </Card>
      </div>
    </Fragment>
  );
}