import { NextResponse } from "next/server";
import mercadopago from "@/lib/mercadopago";

export async function POST() {
  const preference = await mercadopago.preferences.create({
    items: [
      {
        title: "FlowBio PRO",
        quantity: 1,
        unit_price: 29.9,
      },
    ],
    back_urls: {
      success: "http://localhost:3000/dashboard",
    },
  });

  return NextResponse.json({ url: preference.body.init_point });
}