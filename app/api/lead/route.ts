import { NextRequest, NextResponse } from "next/server";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI!);
const db = client.db();
const collection = db.collection("leads");

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, phone, courseDomain, noOfCandidates, modeOfDelivery, location } = body;

    if (!name || !email || !company) {
      return NextResponse.json({ error: "Name, email, and company are required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    const lead = {
      name,
      email,
      company,
      phone: phone || "",
      courseDomain: courseDomain || "",
      noOfCandidates: noOfCandidates || "",
      modeOfDelivery: modeOfDelivery || "",
      location: location || "",
      createdAt: new Date(),
    };

    await collection.insertOne(lead);

    return NextResponse.json({ success: true, message: "Lead submitted successfully" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
