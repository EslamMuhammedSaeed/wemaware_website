import { postAnalyticsEvent, requestAnalyticsSession } from "./analyticsApi";

import type {
  AnalyticsEvent,
  AnalyticsEventPayload,
  AnalyticsSession,
  ApplyPilotSource,
  PricingTierId,
  ProductOverviewSource,
  VideoProgressPercentage,
} from "./analyticsTypes";

function createId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/*
 * Created once for the current page load.
 */
const pageViewId = createId();

/*
 * This Promise is shared by every component.
 * It prevents multiple GET requests.
 */
let analyticsSessionPromise: Promise<AnalyticsSession | null> | null = null;

export function initializeAnalytics(): Promise<AnalyticsSession | null> {
  if (analyticsSessionPromise) {
    return analyticsSessionPromise;
  }

  analyticsSessionPromise = requestAnalyticsSession().catch((error) => {
    console.warn("Analytics initialization failed.", error);

    return null;
  });

  return analyticsSessionPromise;
}

export async function trackAnalyticsEvent(
  event: AnalyticsEvent
): Promise<void> {
  const session = await initializeAnalytics();

  /*
   * Tracking failure must never prevent the website
   * from working.
   */
  if (!session || !session.trackingEnabled) {
    return;
  }

  const payload: AnalyticsEventPayload = {
    event_id: createId(),
    tracking_session_id: session.trackingSessionId,
    page_view_id: pageViewId,

    event_name: event.name,
    occurred_at: new Date().toISOString(),

    page: {
      url: window.location.href,
      path: `${window.location.pathname}${window.location.search}${window.location.hash}`,
      title: document.title,
      referrer: document.referrer || null,
    },

    client: {
      language: navigator.language,
      viewport_width: window.innerWidth,
      viewport_height: window.innerHeight,
    },

    event_data: {
      ...event.data,
    },
  };

  try {
    await postAnalyticsEvent(payload, session.trackingToken);
  } catch (error) {
    console.warn(`Analytics event "${event.name}" failed.`, error);
  }
}

export function trackApplyForPilotClick(
  source: ApplyPilotSource
): Promise<void> {
  return trackAnalyticsEvent({
    name: "apply_for_pilot_click",
    data: {
      source,
    },
  });
}

export function trackProductOverviewClick(
  source: ProductOverviewSource
): Promise<void> {
  return trackAnalyticsEvent({
    name: "watch_product_overview_click",
    data: {
      source,
    },
  });
}

export function trackProductVideoPlay(
  source: ProductOverviewSource
): Promise<void> {
  return trackAnalyticsEvent({
    name: "product_video_play",
    data: {
      video_id: "product_overview",
      source,
    },
  });
}

export function trackProductVideoProgress(
  progressPercent: VideoProgressPercentage
): Promise<void> {
  return trackAnalyticsEvent({
    name: "product_video_progress",
    data: {
      video_id: "product_overview",
      progress_percent: progressPercent,
    },
  });
}

export function trackPilotFormSubmission(data: {
  primaryCountryCode: string;
  lenderTypeId: string;
  operatingModelId: string;
  targetLaunchTimelineId: string;
}): Promise<void> {
  return trackAnalyticsEvent({
    name: "apply_for_pilot_submit",
    data: {
      form_version: "pilot_access_v1",

      primary_country_code: data.primaryCountryCode,

      lender_type_id: data.lenderTypeId,

      operating_model_id: data.operatingModelId,

      target_launch_timeline_id: data.targetLaunchTimelineId,
    },
  });
}

export function trackPricingTierSelection(
  tierId: PricingTierId,
  source: "pricing_matrix" | "pricing_card"
): Promise<void> {
  return trackAnalyticsEvent({
    name: "pricing_tier_cta_select",
    data: {
      tier_id: tierId,
      source,
    },
  });
}
