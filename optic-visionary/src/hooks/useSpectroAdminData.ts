import { useCallback, useEffect, useState } from "react";
import {
  deriveCustomersFromBookings,
  getBookings,
  getManualCustomers,
  getOpticProducts,
  type CheckoutBooking,
  type ManualCustomer,
  type OpticProduct,
} from "@/lib/spectroAdminStorage";

export function useSpectroAdminData() {
  const [bookings, setBookings] = useState<CheckoutBooking[]>(() => getBookings());
  const [optics, setOptics] = useState<OpticProduct[]>(() => getOpticProducts());
  const [manualCustomers, setManualCustomers] = useState<ManualCustomer[]>(() => getManualCustomers());

  const refresh = useCallback(() => {
    setBookings(getBookings());
    setOptics(getOpticProducts());
    setManualCustomers(getManualCustomers());
  }, []);

  useEffect(() => {
    const onStorage = () => refresh();
    window.addEventListener("spectro-admin-storage", onStorage);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("spectro-admin-storage", onStorage);
      window.removeEventListener("storage", onStorage);
    };
  }, [refresh]);

  const derivedCustomers = deriveCustomersFromBookings(bookings);

  return { bookings, optics, manualCustomers, derivedCustomers, refresh };
}
