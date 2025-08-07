// firebaseContactAPI.js
import { db } from "./firebase";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";

// ADD contact
export const addContact = async (contactData) => {
  try {
    await addDoc(collection(db, "contacts"), {
      ...contactData,
      createdAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error("Error adding contact:", error);
    return { success: false, error };
  }
};

// GET all contacts
export const getAllContacts = async () => {
  try {
    const snapshot = await getDocs(collection(db, "contacts"));
    const data = snapshot.docs.map(doc => ({
      _id: doc.id,
      ...doc.data()
    }));
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching contacts:", error);
    return { success: false, error };
  }
};

// DELETE contact
export const deleteContact = async (id) => {
  try {
    await deleteDoc(doc(db, "contacts", id));
    return { success: true };
  } catch (error) {
    console.error("Error deleting contact:", error);
    return { success: false, error };
  }
};
