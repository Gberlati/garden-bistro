import fallbackJson from "../../content/garden-content.json";
import type {
  DeliveryStatus,
  GardenContent,
  GardenDailyMenu,
  GardenEvent,
  GardenOffering,
  GardenSettings,
  OperationStatus,
  PublicationStatus
} from "@/types/garden";
import { hasSupabaseEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { todayISO } from "@/lib/format";

type SettingsRow = {
  brand_name: string;
  short_name: string;
  whatsapp_phone: string;
  instagram_handle: string;
  address: string;
  regular_hours: string;
  lunch_price: number;
  lemonade_price: number;
  maps_url: string;
  google_maps_embed: string | null;
  seo_title_pt: string;
  seo_description_pt: string;
  english_enabled: boolean;
  updated_at: string;
};

type MenuRow = {
  id: string;
  service_date: string;
  title_pt: string;
  description_pt: string;
  image_url: string | null;
  image_alt_pt: string | null;
  price: number;
  lemonade_price: number;
  service_start: string;
  service_end: string;
  delivery_status: DeliveryStatus;
  publication_status: PublicationStatus;
  updated_at: string;
};

type OperationRow = {
  status: OperationStatus;
  notice_id: string | null;
  updated_at: string;
};

type NoticeRow = {
  notice_type: string;
  body_pt: string;
  is_public: boolean;
  updated_at: string;
};

type OfferingRow = {
  id: "frozen" | "sandwiches" | "special";
  enabled: boolean;
  availability_status: string;
  title_pt: string;
  body_pt: string;
  whatsapp_message_pt: string | null;
};

type EventRow = {
  id: string;
  slug: string | null;
  enabled: boolean;
  kicker_pt: string | null;
  title_pt: string;
  description_pt: string;
  whatsapp_message_pt: string | null;
};

type QueryResult<T> = {
  data: T | null;
  error: { code?: string; message?: string } | null;
};

const fallbackContent = fallbackJson as GardenContent;

function hasBlockingError<T>(result: QueryResult<T>) {
  return Boolean(result.error && result.error.code !== "PGRST116");
}

function normalizeTime(value: string | null | undefined, fallback: string) {
  return String(value || fallback).slice(0, 5);
}

function mapSettings(row: SettingsRow | null): GardenSettings {
  if (!row) return fallbackContent.settings;

  return {
    brandName: row.brand_name,
    shortName: row.short_name,
    whatsappPhone: row.whatsapp_phone,
    instagramHandle: row.instagram_handle,
    address: row.address,
    regularHours: row.regular_hours,
    lunchPrice: row.lunch_price,
    lemonadePrice: row.lemonade_price,
    mapsUrl: row.maps_url,
    googleMapsEmbed: row.google_maps_embed || fallbackContent.settings.googleMapsEmbed,
    seoTitle: row.seo_title_pt,
    seoDescription: row.seo_description_pt,
    englishEnabled: row.english_enabled
  };
}

function mapMenu(row: MenuRow | null, settings: GardenSettings): GardenDailyMenu {
  if (!row) {
    return {
      ...fallbackContent.dailyMenu,
      serviceDate: fallbackContent.dailyMenu.serviceDate || todayISO(),
      price: settings.lunchPrice,
      lemonadePrice: settings.lemonadePrice
    };
  }

  return {
    id: row.id,
    serviceDate: row.service_date,
    title: row.title_pt,
    description: row.description_pt,
    imageUrl: row.image_url || "",
    imageAlt: row.image_alt_pt || `${row.title_pt} do Garden Bistrô`,
    price: row.price,
    lemonadePrice: row.lemonade_price,
    serviceStart: normalizeTime(row.service_start, "12:00"),
    serviceEnd: normalizeTime(row.service_end, "14:30"),
    deliveryStatus: row.delivery_status,
    publicationStatus: row.publication_status
  };
}

function mapOperation(operation: OperationRow | null, notice: NoticeRow | null) {
  return {
    status: operation?.status || fallbackContent.operation.status,
    noticeType: notice?.notice_type || fallbackContent.operation.noticeType,
    noticeText: notice?.body_pt || fallbackContent.operation.noticeText,
    noticePublic: notice?.is_public ?? fallbackContent.operation.noticePublic
  };
}

function mapOfferings(rows: OfferingRow[] | null) {
  const offerings = { ...fallbackContent.offerings };
  if (!rows) return offerings;

  for (const row of rows) {
    offerings[row.id] = {
      enabled: row.enabled,
      availability: row.availability_status,
      title: row.title_pt,
      body: row.body_pt,
      whatsappMessage:
        row.whatsapp_message_pt || fallbackContent.offerings[row.id].whatsappMessage
    } satisfies GardenOffering;
  }

  return offerings;
}

function mapEvents(rows: EventRow[] | null): GardenEvent[] {
  if (!rows?.length) return fallbackContent.events;

  return rows.map((row) => ({
    id: row.slug || row.id,
    enabled: row.enabled,
    kicker: row.kicker_pt || "Garden",
    title: row.title_pt,
    description: row.description_pt,
    whatsappMessage:
      row.whatsapp_message_pt || "Olá, Garden! Vim pelo site e gostaria de falar com vocês."
  }));
}

export async function getGardenContent(options: { admin?: boolean } = {}) {
  if (!hasSupabaseEnv()) return fallbackContent;

  try {
    const supabase = await createSupabaseServerClient();
    const menuQuery = supabase
      .from("daily_menus")
      .select(
        "id, service_date, title_pt, description_pt, image_url, image_alt_pt, price, lemonade_price, service_start, service_end, delivery_status, publication_status, updated_at"
      )
      .order("service_date", { ascending: false })
      .order("updated_at", { ascending: false })
      .limit(1);

    if (!options.admin) {
      menuQuery.in("publication_status", ["published", "soldout"]);
    }

    const [settingsResult, operationResult, menuResult, offeringsResult, eventsResult] =
      await Promise.all([
        supabase
          .from("site_settings")
          .select(
            "brand_name, short_name, whatsapp_phone, instagram_handle, address, regular_hours, lunch_price, lemonade_price, maps_url, google_maps_embed, seo_title_pt, seo_description_pt, english_enabled, updated_at"
          )
          .maybeSingle<SettingsRow>(),
        supabase
          .from("operation_state")
          .select("status, notice_id, updated_at")
          .maybeSingle<OperationRow>(),
        menuQuery.maybeSingle<MenuRow>(),
        supabase
          .from("offerings")
          .select(
            "id, enabled, availability_status, title_pt, body_pt, whatsapp_message_pt"
          )
          .order("order_position", { ascending: true })
          .returns<OfferingRow[]>(),
        supabase
          .from("events")
          .select(
            "id, slug, enabled, kicker_pt, title_pt, description_pt, whatsapp_message_pt"
          )
          .eq("enabled", true)
          .eq("publication_status", "published")
          .order("created_at", { ascending: true })
          .returns<EventRow[]>()
      ]);

    if (
      hasBlockingError(settingsResult) ||
      hasBlockingError(operationResult) ||
      hasBlockingError(menuResult) ||
      hasBlockingError(offeringsResult) ||
      hasBlockingError(eventsResult)
    ) {
      console.error("Supabase content query failed", {
        settings: settingsResult.error,
        operation: operationResult.error,
        menu: menuResult.error,
        offerings: offeringsResult.error,
        events: eventsResult.error
      });
      return fallbackContent;
    }

    const noticeResult = operationResult.data?.notice_id
      ? await supabase
          .from("operation_notices")
          .select("notice_type, body_pt, is_public, updated_at")
          .eq("id", operationResult.data.notice_id)
          .maybeSingle<NoticeRow>()
      : await supabase
          .from("operation_notices")
          .select("notice_type, body_pt, is_public, updated_at")
          .eq("is_public", true)
          .order("priority", { ascending: false })
          .order("updated_at", { ascending: false })
          .limit(1)
          .maybeSingle<NoticeRow>();

    const settings = mapSettings(settingsResult.data);
    const dailyMenu = mapMenu(menuResult.data, settings);
    const operation = mapOperation(operationResult.data, noticeResult.data);
    const updatedAt =
      menuResult.data?.updated_at ||
      noticeResult.data?.updated_at ||
      operationResult.data?.updated_at ||
      settingsResult.data?.updated_at ||
      fallbackContent.updatedAt;

    return {
      updatedAt,
      settings,
      operation,
      dailyMenu,
      offerings: mapOfferings(offeringsResult.data),
      events: mapEvents(eventsResult.data)
    } satisfies GardenContent;
  } catch (error) {
    console.error("Garden content fallback", error);
    return fallbackContent;
  }
}

export function getFallbackGardenContent() {
  return fallbackContent;
}
