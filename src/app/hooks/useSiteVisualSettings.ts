import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_SITE_VISUAL_SETTINGS,
  getSiteVisualSettings,
  SiteVisualSettings,
} from '../services/siteVisualSettingsService';

const SITE_VISUAL_SETTINGS_CACHE_KEY = 'arvorefamilia:site-visual-settings:public:v2';
const LEGACY_CACHE_KEY = 'arvorefamilia:site-visual-settings:public';

function publicCacheProjection(settings: Partial<SiteVisualSettings>): Partial<SiteVisualSettings> {
  const result: Record<string, unknown> = {};
  for (const key of ["home_logo_media_url", "home_background_media_url", "home_background_color", "home_background_media_opacity", "global_identity_name", "global_identity_short_name", "global_identity_tagline", "global_primary_color", "global_accent_color", "global_text_color", "global_muted_text_color", "global_card_background_color", "global_button_radius", "global_card_radius", "home_logo_alt_text", "entrance_eyebrow", "entrance_title", "entrance_description", "entrance_login_title", "entrance_login_description", "entrance_first_access_title", "entrance_first_access_description", "entrance_confirmation_title", "entrance_confirmation_description", "entrance_login_cta_label", "entrance_first_access_cta_label", "entrance_create_account_cta_label", "entrance_forgot_password_label", "entrance_footer_note", "public_terms_label", "public_terms_url", "public_privacy_label", "public_privacy_url", "public_support_label", "public_support_url", "seo_title", "seo_description", "social_share_image_url"]) {
    if (Object.prototype.hasOwnProperty.call(settings, key)) result[key] = settings[key as keyof SiteVisualSettings];
  }
  return result as Partial<SiteVisualSettings>;
}

function readCachedSiteVisualSettings() {
  if (typeof window === 'undefined') return DEFAULT_SITE_VISUAL_SETTINGS;

  try {
    window.localStorage.removeItem(LEGACY_CACHE_KEY);
    const raw = window.localStorage.getItem(SITE_VISUAL_SETTINGS_CACHE_KEY);
    if (!raw) return DEFAULT_SITE_VISUAL_SETTINGS;

    const parsed = JSON.parse(raw) as Partial<SiteVisualSettings>;
    return {
      ...DEFAULT_SITE_VISUAL_SETTINGS,
      ...publicCacheProjection(parsed),
    };
  } catch {
    return DEFAULT_SITE_VISUAL_SETTINGS;
  }
}

function cacheSiteVisualSettings(settings: SiteVisualSettings) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(SITE_VISUAL_SETTINGS_CACHE_KEY, JSON.stringify(publicCacheProjection(settings)));
  } catch {
    // Cache is best effort. Public settings still load from Supabase on every mount.
  }
}

export function useSiteVisualSettings() {
  const [settings, setSettings] = useState<SiteVisualSettings>(() => readCachedSiteVisualSettings());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getSiteVisualSettings();
      cacheSiteVisualSettings(data);
      setSettings(data);
      return data;
    } catch (nextError) {
      const message = nextError instanceof Error
        ? nextError.message
        : 'Não foi possível carregar as configurações públicas.';
      setError(message);
      const cachedSettings = readCachedSiteVisualSettings();
      setSettings(cachedSettings);
      return cachedSettings;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    async function loadSettings() {
      setLoading(true);
      setError(null);

      try {
        const data = await getSiteVisualSettings();
        cacheSiteVisualSettings(data);
        if (mounted) {
          setSettings(data);
        }
      } catch (nextError) {
        if (mounted) {
          const message = nextError instanceof Error
            ? nextError.message
            : 'Não foi possível carregar as configurações públicas.';
          setError(message);
          setSettings(readCachedSiteVisualSettings());
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    void loadSettings();

    return () => {
      mounted = false;
    };
  }, []);

  return {
    settings,
    loading,
    error,
    reload,
  };
}
