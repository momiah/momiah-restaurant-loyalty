// A customer's latest points earnings, newest first. Written by the server, so
// read-only here.
import { useEffect, useState } from "react";
import { collection, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../config/firebase";

export function usePointsHistory(restaurantId, uid) {
  const [entries, setEntries] = useState([]);
  useEffect(() => {
    if (!restaurantId || !uid) return undefined;
    const q = query(
      collection(db, "restaurants", restaurantId, "customers", uid, "pointsHistory"),
      orderBy("createdAt", "desc"),
      limit(20)
    );
    return onSnapshot(q, (snap) => setEntries(snap.docs.map((d) => ({ id: d.id, ...d.data() }))), () => setEntries([]));
  }, [restaurantId, uid]);
  return entries;
}
