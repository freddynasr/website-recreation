"use server";
import { cookies } from "next/headers";

const baseUrl = process.env.BASE_URL || "http://localhost:3000";
console.log(baseUrl);

export const getLocalData = async (key: string) => {
  const cookieStore = await cookies();
  try {
    const value = await cookieStore.get(key)?.value;
    if (value) {
      return value.toString();
    }
  } catch (e) {
    console.log(e);
  }
  return "";
};

type Method = "GET" | "POST" | "PUT" | "DELETE";

export const fetchApi = async (
  endpoint: string,
  method: Method = "GET",
  body?: unknown,
) => {
  const authorization: string = await getLocalData("authematic");

  const url = `${baseUrl}${endpoint}`;
  const options: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: authorization,
    },
    body: body ? JSON.stringify(body) : undefined,
  };

  console.log("Fetching API with options:", options);

  try {
    const response = await fetch(url, options);
    console.log("API response status:", response.ok, response.status);
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};
