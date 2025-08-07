import React, { useState, Fragment, useEffect } from 'react';
import { Card, CardContent, Button, Typography, TextField, Grid, CircularProgress } from '@mui/material';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, updateDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db, storage } from '../../API/firebase'; 
import { IoMdClose } from 'react-icons/io';

export default function PhotoCreate({ Datahandler, editdata, iscreate, isedit, openHandler }) {
  const [title, setTitle] = useState(editdata ? editdata.Title : '');
  const [category, setCategory] = useState(editdata ? editdata.Category : '');
  const [images, setImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editdata && editdata.Images) {
      setPreviewUrls(editdata.Images.map(img => img.URL));
    }
  }, [editdata]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    const previews = files.map(file => URL.createObjectURL(file));
    setPreviewUrls(previews);
  };

  const handleUpload = async () => {
    if (!title || !category || (!images.length && iscreate)) {
      setError('All fields are required.');
      return;
    }

    try {
      setUploading(true);
      const imageMetaArray = [];

      // Only upload new images in create mode or if new ones are selected in edit
      if (images.length > 0) {
        for (let file of images) {
          const storageRef = ref(storage, `gallery/${Date.now()}_${file.name}`);
          const uploadTask = await uploadBytesResumable(storageRef, file);
          const downloadURL = await getDownloadURL(uploadTask.ref);
          imageMetaArray.push({ URL: downloadURL });
        }
      }

      const dataToSave = {
        Title: title,
        Category: category,
        Images: imageMetaArray.length > 0 ? imageMetaArray : editdata.Images,
        createdAt: serverTimestamp(),
      };

      if (iscreate) {
        await addDoc(collection(db, 'photos'), dataToSave);
      }

      if (isedit && editdata._id) {
        const docRef = doc(db, 'photos', editdata._id);
        await updateDoc(docRef, dataToSave);
      }

      setUploading(false);
      openHandler(); // close modal
      Datahandler(); // refresh list
    } catch (err) {
      console.error("Upload error", err);
      setUploading(false);
      setError('Something went wrong!');
    }
  };

  return (
    <Fragment>
      <div className='bg-black opacity-30 z-30 fixed w-full top-0 bottom-0 left-0 right-0'></div>
      <div className='h-[90vh] overflow-y-scroll rounded-[20px] top-10 z-50 fixed bottom-10 left-10 right-10' style={{ backgroundColor: "white" }}>
        <Card>
          <div className='relative pt-5 '>
            <button className='absolute right-[20px] font-bold text-[30px] text-gray-500' onClick={openHandler}><IoMdClose /></button>
            <div className='flex items-center justify-center text-[20px] font-bold'>
              {isedit ? "Update Photo" : "Upload Photo"}
            </div>
          </div>
          <CardContent>
            <Grid container spacing={2}>
              {error && <Grid item xs={12}><Typography color="error">{error}</Typography></Grid>}

              <Grid item xs={12}>
                <Typography variant="body1" fontWeight="bold">Photo Title <sup className='text-[#ff1b1b]'>*</sup></Typography>
                <TextField fullWidth value={title} onChange={(e) => setTitle(e.target.value)} />
              </Grid>

              <Grid item xs={12}>
                <Typography variant="body1" fontWeight="bold">Category <sup className='text-[#ff1b1b]'>*</sup></Typography>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className='w-full h-[60px] px-2 border rounded-[10px]'>
                  <option value="">--Select a Category--</option>
                  <option value="Interio">Interio</option>
                  <option value="Modular">Modular</option>
                  <option value="EduFurn">EduFurn</option>
                  <option value="MediFurn">MediFurn</option>
                  <option value="Shopfit">Shopfit</option>
                </select>
              </Grid>

              <Grid item xs={12}>
                <Typography variant="body1" fontWeight="bold">Upload Images {iscreate ? <sup className='text-[#ff1b1b]'>*</sup> : ''}</Typography>
                <input type="file" multiple onChange={handleImageChange} accept="image/*" />
              </Grid>

              <Grid item xs={12}>
                <Typography variant="body1" fontWeight="bold">Preview:</Typography>
                <div className='flex flex-wrap gap-3 mt-2'>
                  {previewUrls.map((url, index) => (
                    <img key={index} src={url} alt={`preview-${index}`} className='w-[120px] h-[100px] object-cover rounded-md' />
                  ))}
                </div>
              </Grid>

              <Grid item xs={12} textAlign="center">
                <Button variant="contained" color="success" onClick={handleUpload} disabled={uploading}>
                  {uploading ? <CircularProgress size={24} /> : isedit ? "Update" : "Upload"}
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </div>
    </Fragment>
  );
}
