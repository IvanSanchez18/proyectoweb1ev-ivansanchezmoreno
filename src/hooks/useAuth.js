import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient.js";

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async (sessionUser) => {
      if (!sessionUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      const { data: extraData } = await supabase
        .from("users")
        .select("*")
        .eq("email", sessionUser.email)
        .maybeSingle();

      setUser({ ...sessionUser, ...extraData });
      setLoading(false);
    };

    supabase.auth.getSession().then(({ data }) => {
      fetchUserData(data.session?.user ?? null);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        fetchUserData(session?.user ?? null);
      }
    );

    return () => {
      subscription.subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
      await supabase.auth.signOut();
      setUser(null);
    };

  return { user, setUser, loading, logout };
}