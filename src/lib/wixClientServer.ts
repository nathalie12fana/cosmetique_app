import { createClient } from "@wix/sdk";
import { products, collections } from "@wix/stores";
 
export const wixClientServer = async () => {
  return createClient({
    modules: {
      products,
      collections,
    },
    auth: {
      apiKey: process.env.WIX_API_KEY!,
    },
  });
};