import { api } from "@/lib/api";
import { endpoints } from "@/lib/endpoints";
import { HomeProduct } from "../types/product-detail";

export async function getHomeProducts(): Promise<HomeProduct[]> {
  return api<HomeProduct[]>(`${endpoints.products.homePage}`, {
    method: "GET",
  });
}
