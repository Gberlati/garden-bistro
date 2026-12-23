"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasSupabaseEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { moneyBRL } from "@/lib/format";

type EditorRole = "admin" | "editor";

function text(formData: FormData, key: string, fallback = "") {
  return String(formData.get(key) || fallback).trim();
}

function numeric(formData: FormData, key: string, fallback: number) {
  const value = Number(formData.get(key));
  return Number.isFinite(value) ? value : fallback;
}

function checkbox(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

function slugFileName(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function requireEditor() {
  if (!hasSupabaseEnv()) redirect("/admin?error=config");

  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) redirect("/login");

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .maybeSingle<{ role: EditorRole | "viewer" }>();

  if (error || !profile || !["admin", "editor"].includes(profile.role)) {
    redirect("/admin?error=permission");
  }

  return { supabase, user: userData.user };
}

export async function saveGardenContent(formData: FormData) {
  const { supabase, user } = await requireEditor();

  const price = numeric(formData, "price", 40);
  const lemonadePrice = numeric(formData, "lemonadePrice", 43);
  const title = text(formData, "title", "Prato do dia");
  const description = text(formData, "description");
  const serviceDate = text(formData, "serviceDate");
  const publicationStatus = text(formData, "publicationStatus", "published");
  const operationStatus = text(formData, "operationStatus", "consult");
  const noticeText = text(formData, "noticeText");
  const existingImageUrl = text(formData, "existingImageUrl");
  let imageUrl = existingImageUrl;

  const image = formData.get("image");
  if (image instanceof File && image.size > 0) {
    const safeName = slugFileName(image.name || "prato.jpg");
    const storagePath = `daily-menus/${serviceDate || Date.now()}-${Date.now()}-${safeName}`;
    const { error: uploadError } = await supabase.storage
      .from("garden-media")
      .upload(storagePath, image, {
        contentType: image.type || "image/jpeg",
        upsert: false
      });

    if (uploadError) redirect("/admin?error=upload");

    const { data } = supabase.storage.from("garden-media").getPublicUrl(storagePath);
    imageUrl = data.publicUrl;

    await supabase.from("media_assets").insert({
      file_url: imageUrl,
      storage_path: storagePath,
      alt_pt: `${title} do Garden Bistrô`,
      usage: "daily_menu",
      uploaded_by: user.id
    });
  }

  const settingsPayload = {
    id: true,
    brand_name: text(formData, "brandName", "Garden Bistrô Vegano"),
    short_name: text(formData, "shortName", "Garden Bistrô"),
    whatsapp_phone: text(formData, "whatsappPhone"),
    instagram_handle: text(formData, "instagramHandle").replace(/^@/, ""),
    address: text(formData, "address"),
    regular_hours: text(formData, "regularHours"),
    lunch_price: price,
    lemonade_price: lemonadePrice,
    maps_url: text(formData, "mapsUrl"),
    google_maps_embed: text(formData, "googleMapsEmbed"),
    seo_title_pt: text(formData, "seoTitle"),
    seo_description_pt: text(formData, "seoDescription"),
    english_enabled: false
  };

  const { error: settingsError } = await supabase
    .from("site_settings")
    .upsert(settingsPayload, { onConflict: "id" });
  if (settingsError) redirect("/admin?error=save");

  let noticeId: string | null = null;
  if (noticeText) {
    const { data: notice, error: noticeError } = await supabase
      .from("operation_notices")
      .insert({
        notice_type: text(formData, "noticeType", "normal"),
        body_pt: noticeText,
        is_public: checkbox(formData, "noticePublic"),
        priority: 10,
        created_by: user.id,
        updated_by: user.id
      })
      .select("id")
      .single<{ id: string }>();

    if (noticeError) redirect("/admin?error=save");
    noticeId = notice.id;
  }

  const { error: operationError } = await supabase.from("operation_state").upsert(
    {
      id: true,
      status: operationStatus,
      notice_id: noticeId,
      updated_by: user.id
    },
    { onConflict: "id" }
  );
  if (operationError) redirect("/admin?error=save");

  const whatsappMessage = `Olá, Garden! Quero reservar o almoço de hoje. Vi no site: ${title}. Almoço ${moneyBRL(
    price
  )} ou almoço com limonada ${moneyBRL(lemonadePrice)}.`;

  const { error: menuError } = await supabase.from("daily_menus").upsert(
    {
      service_date: serviceDate,
      title_pt: title,
      description_pt: description,
      image_url: imageUrl || null,
      image_alt_pt: `${title} do Garden Bistrô`,
      price,
      lemonade_price: lemonadePrice,
      service_start: text(formData, "serviceStart", "12:00"),
      service_end: text(formData, "serviceEnd", "14:30"),
      delivery_status: text(formData, "deliveryStatus", "consult"),
      publication_status: publicationStatus,
      whatsapp_message_pt: whatsappMessage,
      updated_by: user.id,
      published_at: publicationStatus === "draft" ? null : new Date().toISOString()
    },
    { onConflict: "service_date" }
  );

  if (menuError) redirect("/admin?error=save");

  await supabase.from("audit_log").insert({
    actor_id: user.id,
    action: "save_content",
    entity_type: "daily_menu",
    entity_id: serviceDate,
    after: {
      title,
      publicationStatus,
      operationStatus
    }
  });

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?saved=1");
}
