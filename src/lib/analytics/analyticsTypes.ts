export type ApplyPilotSource =
  | "navbar"
  | "mobile_navigation"
  | "hero"
  | "faq"
  | "footer"
  | "cta_section"
  | "pricing";

export type ProductOverviewSource =
  | "hero_secondary_cta"
  | "hero_video_play_button"
  | "native_video_controls";

export type VideoProgressPercentage = 25 | 50 | 100;

export type PricingTierId =
  | "basic"
  | "starter"
  | "growth"
  | "scale"
  | "enterprise";

export interface AnalyticsSession {
  trackingSessionId: string;
  trackingToken?: string;
  trackingEnabled: boolean;
  expiresAt?: string;
}

export interface ApplyForPilotClickEvent {
  name: "apply_for_pilot_click";
  data: {
    source: ApplyPilotSource;
  };
}

export interface ProductOverviewClickEvent {
  name: "watch_product_overview_click";
  data: {
    source: ProductOverviewSource;
  };
}

export interface ProductVideoPlayEvent {
  name: "product_video_play";
  data: {
    video_id: "product_overview";
    source: ProductOverviewSource;
  };
}

export interface ProductVideoProgressEvent {
  name: "product_video_progress";
  data: {
    video_id: "product_overview";
    progress_percent: VideoProgressPercentage;
  };
}

export interface PilotFormSubmitEvent {
  name: "apply_for_pilot_submit";
  data: {
    form_version: "pilot_access_v1";
    primary_country_code: string;
    lender_type_id: string;
    operating_model_id: string;
    target_launch_timeline_id: string;
  };
}

export interface PricingTierSelectionEvent {
  name: "pricing_tier_cta_select";
  data: {
    tier_id: PricingTierId;
    source: "pricing_matrix" | "pricing_card";
  };
}

export type AnalyticsEvent =
  | ApplyForPilotClickEvent
  | ProductOverviewClickEvent
  | ProductVideoPlayEvent
  | ProductVideoProgressEvent
  | PilotFormSubmitEvent
  | PricingTierSelectionEvent;

export interface AnalyticsEventPayload {
  event_id: string;
  tracking_session_id: string;
  page_view_id: string;

  event_name: AnalyticsEvent["name"];
  occurred_at: string;

  page: {
    url: string;
    path: string;
    title: string;
    referrer: string | null;
  };

  client: {
    language: string;
    viewport_width: number;
    viewport_height: number;
  };

  event_data: Record<string, string | number | boolean | null>;
}
