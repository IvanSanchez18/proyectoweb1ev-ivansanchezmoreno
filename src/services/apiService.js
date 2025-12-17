import { supabase } from './supabaseClient';

export const getTeamsWithStadium = async () => {
  const { data, error } = await supabase
    .from('teams_with_stadium')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error("Error fetching teams:", error);
    return [];
  }
  return data || [];
};

export const getTeamInformationById = async (id) => {
  const { data, error } = await supabase
    .from('information_team')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error(`Error fetching team information with id ${id}:`, error);
    return null;
  }

  return data;
};

export const getPlayersByTeamId = async (teamId) => {
  const { data, error } = await supabase
    .from('player_information_card')
    .select('*')
    .eq('team_id', teamId)
    .order('jersey_number', { ascending: true });

  if (error) {
    console.error(`Error fetching players for team ${teamId}:`, error);
    return [];
  }

  return data || [];
};

export const registerUser = async (formData) => {
  const { data, error } = await supabase.auth.signUp({
    email: formData.email,
    password: formData.password,
  },
    {
      emailRedirectTo: "http://localhost:5173/login"
    });

  if (error) return { error };

  const { error: insertError } = await supabase.from("users").insert([{
    name: formData.name,
    alias: formData.alias,
    role: formData.role,
    gender: formData.gender,
    phone: formData.phone,
    description: formData.description,
    email: formData.email
  }]);

  if (insertError) return { error: insertError };

  return { data };
};

export const updateUserAvatar = async (email, avatarUrl) => {
  const { data: rows, error: selectError } = await supabase
    .from("users")
    .select("*")
    .eq("email", email);

  if (selectError) {
    console.error("Error en select:", selectError.message);
    return { error: selectError };
  }

  const { data, error } = await supabase
    .from("users")
    .update({ avatar_url: avatarUrl })
    .eq("email", email)
    .select();

  if (error) {
    console.error("Error actualizando avatar:", error.message);
    return { error };
  }

  console.log("Fila actualizada:", data);
  return { success: true, data };
};

export const uploadCustomAvatar = async (userId, file) => {
  const filePath = `${userId}.png`;

  const { error } = await supabase.storage
    .from("avatar-custom")
    .upload(filePath, file, { upsert: true });

  if (error) {
    console.error("Error al subir el avatar:", error.message);
    return { error };
  }

  const publicUrl = `https://ivlbixqoumshfchhcwjn.supabase.co/storage/v1/object/public/avatar-custom/${filePath}?t=${Date.now()}`;
  console.log("Avatar subido:", publicUrl);
  return { url: publicUrl };

};

export const getTeamClassification = async () => {
  const { data, error } = await supabase
    .from('v_team_classification')
    .select('*')
    .order('total_points', { ascending: false })
    .order('goal_difference', { ascending: false })
    .order('goals_scored', { ascending: false });

  if (error) {
    console.error("Error fetching team classification:", error.message);
    return [];
  }

  return data || [];
};

export async function getCompetitionPositions() {
  const { data, error } = await supabase
    .from("competition_positions")
    .select("*");

  if (error) {
    console.error("Error fetching competition positions:", error);
    return [];
  }

  return data;
}

export const getImagesCarousel = async () => {
  const { data, error } = await supabase
    .from("images_carousel")
    .select("*")
  if (error) {
    console.error("Error fetching images_carousel:", error.message);
    return [];
  }

  return data || [];
};

export const getBestStatsPlayers = async () => {
  const { data, error } = await supabase
    .from("best_stats_players")
    .select("*")

  if (error) {
    console.error("Error fetching best stats players:", error.message);
    return [];
  }

  return data || [];
};

export async function getColaborators() {
  const { data, error } = await supabase
    .from("get_colaborators")
    .select("*");

  if (error) {
    console.error("Error fetching colaborators:", error);
    return [];
  }

  return data;
}