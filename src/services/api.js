import { collection, doc, getDoc, getDocs, setDoc, updateDoc, addDoc, query, where, orderBy, deleteDoc } from 'firebase/firestore';
import { db } from './firebase';

/**
 * Generic Fetch Collection Data
 */
export const fetchCollection = async (collectionName, constraints = []) => {
    try {
        const colRef = collection(db, collectionName);
        const q = query(colRef, ...constraints);
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error(`Error fetching ${collectionName}:`, error);
        throw error;
    }
};

/**
 * Generic Fetch Single Document
 */
export const fetchDocument = async (collectionName, docId) => {
    try {
        const docRef = doc(db, collectionName, docId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() };
        }
        return null;
    } catch (error) {
        console.error(`Error fetching document ${collectionName}/${docId}:`, error);
        throw error;
    }
};

/**
 * Generic Create Document
 */
export const createDocument = async (collectionName, data) => {
    try {
        const colRef = collection(db, collectionName);
        const docRef = await addDoc(colRef, {
            ...data,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        return docRef.id;
    } catch (error) {
        console.error(`Error creating document in ${collectionName}:`, error);
        throw error;
    }
};

/**
 * Generic Update Document
 */
export const updateDocument = async (collectionName, docId, data) => {
    try {
        const docRef = doc(db, collectionName, docId);
        await updateDoc(docRef, {
            ...data,
            updatedAt: new Date().toISOString()
        });
        return true;
    } catch (error) {
        console.error(`Error updating document ${collectionName}/${docId}:`, error);
        throw error;
    }
};

/**
 * Generic Delete Document
 */
export const deleteDocumentById = async (collectionName, docId) => {
    try {
        const docRef = doc(db, collectionName, docId);
        await deleteDoc(docRef);
        return true;
    } catch (error) {
        console.error(`Error deleting document ${collectionName}/${docId}:`, error);
        throw error;
    }
};
