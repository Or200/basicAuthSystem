import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SECRET_KEY
);

export const gelAllUsers = async () => {
  const { data, error } = await supabase.from("users").select();
  if (data) {
    return data;
  } else {
    return error;
  }
};

export const validUsername = async (username, password) => {
  const { data, error } = await supabase
    .from("users")
    .select()
    .eq("username", username);
  if (data.length === 0) {
    return "user not found";
  } else {
    if (data[0].password !== password) {
      return "wrong password";
    } else {
      return "Login successful";
    }
  }
};

export const getProducts = async () => {
  const { data, error } = await supabase.from("products").select();
  return data;
};
