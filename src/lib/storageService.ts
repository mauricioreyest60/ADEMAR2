import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { storage, db, auth } from './firebase';

export interface FileUploadProgress {
  progress: number;
  url: string | null;
  error: string | null;
}

export const uploadAsset = async (
  file: File, 
  onProgress?: (progress: number) => void
): Promise<string> => {
  if (!auth.currentUser) throw new Error("Must be signed in to upload assets");

  const storageRef = ref(storage, `assets/${Date.now()}_${file.name}`);
  const uploadTask = uploadBytesResumable(storageRef, file);

  return new Promise((resolve, reject) => {
    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) onProgress(progress);
      },
      (error) => reject(error),
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        
        // Save metadata to Firestore
        await addDoc(collection(db, 'assets'), {
          name: file.name,
          url: downloadURL,
          type: file.type.startsWith('image/') ? 'image' : 
                file.type === 'application/pdf' ? 'pdf' : 'other',
          uploadedAt: serverTimestamp(),
          uploadedBy: auth.currentUser?.uid
        });

        resolve(downloadURL);
      }
    );
  });
};
