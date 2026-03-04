//#region import
import {
  collection,
  addDoc,
  query,
  orderBy,
  where,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { IWish } from "@/models/IWish";
import { WEDDING_DOMAIN } from "@/constants/weddingData";
//#endregion

const WISHES_COLLECTION = "wishes";

export const addWish = async (name: string, message: string): Promise<void> => {
  await addDoc(collection(db, WISHES_COLLECTION), {
    name,
    message,
    domain: WEDDING_DOMAIN,
    createdAt: serverTimestamp(),
  });
};

export const subscribeToWishes = (
  callback: (wishes: IWish[]) => void,
  onError?: (error: Error) => void
): (() => void) => {
  const q = query(
    collection(db, WISHES_COLLECTION),
    where("domain", "==", WEDDING_DOMAIN),
    orderBy("createdAt", "desc")
  );

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const wishes: IWish[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        const createdAt = data.createdAt as Timestamp | null;
        return {
          id: doc.id,
          name: data.name,
          message: data.message,
          domain: data.domain,
          createdAt: createdAt ? createdAt.toDate().toISOString() : new Date().toISOString(),
        };
      });
      callback(wishes);
    },
    (error) => {
      console.error("Firestore subscription error:", error);
      onError?.(error);
    }
  );

  return unsubscribe;
};
