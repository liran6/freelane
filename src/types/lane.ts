/**
 * Core FreeLane domain types shared across the spatial matcher,
 * rules engine, UI layer, TTS, Floating Overlay, and Android Auto.
 */

export type LaneStatus = 'GREEN' | 'YELLOW' | 'RED' | 'NEUTRAL' | 'WAITING_GPS';

export type LaneType = 'NATATZ' | 'HOV_2_PLUS' | 'HOV_3_PLUS';

export type DayType = 'weekday' | 'friday' | 'saturday' | 'holiday' | 'holiday_eve';

export type SupportedLanguage = 'he' | 'en' | 'ru' | 'ar';

export interface LocalizedRoadName {
  he: string;
  en?: string;
  ru?: string;
  ar?: string;
}

export interface TimeWindow {
  /** Minutes from 00:00 in Asia/Jerusalem (e.g., 07:00 = 420). */
  startMinute: number;
  /** Minutes from 00:00 in Asia/Jerusalem (e.g., 10:00 = 600). */
  endMinute: number;
}

export interface LaneSchedule {
  weekday?: TimeWindow[];
  friday?: TimeWindow[];
  saturday?: TimeWindow[];
}

export interface LaneSegment {
  id: string;
  name: LocalizedRoadName;
  laneType: LaneType;
  /** Ordered [lon, lat] coordinates representing the directed road polyline. */
  coordinates: ReadonlyArray<readonly [number, number]>;
  /** Road travel bearing in degrees [0, 360). */
  bearingDeg: number;
  /** Optional schedule; if missing/empty, Fail-Safe Yellow MUST trigger. */
  schedule?: LaneSchedule;
  /** Optional minimum passenger count for HOV lanes (2 or 3). */
  minPassengers?: 2 | 3;
}

export interface GpsReading {
  lat: number;
  lon: number;
  /** Vehicle heading in degrees [0, 360), or null if unavailable. */
  headingDeg: number | null;
  /** Accuracy radius in meters. Values > 50m trigger WAITING_GPS. */
  accuracyMeters: number;
  /** Speed in km/h (used for Auto-Sleep detection). */
  speedKmh: number;
  /** Epoch timestamp in milliseconds. */
  timestampMs: number;
}

export interface EvaluationResult {
  status: LaneStatus;
  segmentId: string | null;
  roadName: LocalizedRoadName | null;
  laneType: LaneType | null;
  activeHoursText: string | null;
  minutesUntilChange: number | null;
  reasonCode:
    | 'ALLOWED_OUTSIDE_HOURS'
    | 'CONDITIONAL_HOV'
    | 'MISSING_SCHEDULE_FAILSAFE'
    | 'FORBIDDEN_ACTIVE_NATATZ'
    | 'NO_NATATZ_SEGMENT'
    | 'GPS_LOW_ACCURACY'
    | 'GPS_STALE';
}
