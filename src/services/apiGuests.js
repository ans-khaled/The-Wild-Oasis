import supabase from "./supabase";

export async function getGuests() {
  const { data, error } = await supabase.from("guests").select("*");

  if (error) {
    console.log("Something went wrong while fetching guests data");
    throw new Error(error);
  }

  return data;
}
