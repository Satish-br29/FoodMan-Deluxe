import { useState } from "react";
import { verifyPayment as verifyPaymentApi } from "../utils/api";
import toast from "react-hot-toast";

export const usePayment = () => {
  const [isProcessing, setIsProcessing] = useState(false);

  const processPayment = async (orderId, paymentMethod) => {
    setIsProcessing(true);

    return new Promise((resolve, reject) => {
      // Simulate real bank gateway handshake with a 2-second timeout
      setTimeout(async () => {
        try {
          const { data } = await verifyPaymentApi(orderId, paymentMethod);
          if (data.success) {
            resolve(data.order);
          } else {
            reject(new Error("Payment verification failed"));
          }
        } catch (error) {
          const errMsg = error.response?.data?.message || "Payment verification failed";
          toast.error(errMsg);
          reject(new Error(errMsg));
        } finally {
          setIsProcessing(false);
        }
      }, 2000);
    });
  };

  return { isProcessing, processPayment };
};
