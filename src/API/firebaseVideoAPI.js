// firebaseVideoAPI.js
import { db } from './firebase';
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query, 
  where
} from 'firebase/firestore';

const COLLECTION = 'youtube_videos';

export const getAllVideos = async () => {
  try {
    const snapshot = await getDocs(collection(db, COLLECTION));
    const data = snapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
    return { success: true, data };
  } catch (error) {
    return { success: false, error };
  }
};

export const getAllYoutubeVideos = async (category = null) => {
  try {
    let q = collection(db, 'youtube_videos');

    if (category) {
      q = query(q, where('Category', '==', category));
    }

    const snapshot = await getDocs(q);
    const videos = snapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));

    return { success: true, data: videos };
  } catch (error) {
    console.error('Error fetching videos:', error);
    return { success: false, data: [], error };
  }
};

export const createVideo = async ({ YoutubeVideoTitle, YoutubeVideoID, Category }) => {
  try {
    await addDoc(collection(db, COLLECTION), {
      YoutubeVideoTitle,
      YoutubeVideoID,
      Category,
      createdAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export const updateVideo = async ({ id, YoutubeVideoTitle, YoutubeVideoID, Category }) => {
  try {
    const videoRef = doc(db, COLLECTION, id);
    await updateDoc(videoRef, {
      YoutubeVideoTitle,
      YoutubeVideoID,
      Category,
      updatedAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export const deleteVideo = async (id) => {
  try {
    const ref = doc(db, 'youtube_videos', id);
    await deleteDoc(ref);
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// Utility to extract ID from YouTube URL
export const getYoutubeIDFromURL = (url) => {
  const match = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})(?:&|$)/);
  return match ? match[1] : null;
};
